import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import { initDatabase, runQuery, getRow, getAll, closeDatabase } from './database.js'
import { seedDatabase } from './seed.js'

const app = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors())
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

// Initialize database
await initDatabase()

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

// Brands endpoints
app.get('/api/brands', async (req, res) => {
  try {
    const brands = await getAll(`
      SELECT b.*, 
             GROUP_CONCAT(p.name) as platforms,
             GROUP_CONCAT(p.color) as platform_colors
      FROM brands b
      LEFT JOIN brand_platforms bp ON b.id = bp.brand_id
      LEFT JOIN platforms p ON bp.platform_id = p.id
      GROUP BY b.id
      ORDER BY b.name
    `)
    
    const formattedBrands = brands.map(brand => ({
      id: brand.id,
      name: brand.name,
      color: brand.color,
      platforms: brand.platforms ? brand.platforms.split(',') : [],
      audience: brand.audience,
      promises: brand.promises,
      toneSliders: {
        friendly: brand.tone_friendly,
        formal: brand.tone_formal,
        professional: brand.tone_professional,
        conversational: brand.tone_conversational
      },
      tabooTopics: brand.taboo_topics ? brand.taboo_topics.split(',') : []
    }))
    
    res.json(formattedBrands)
  } catch (error) {
    console.error('Error fetching brands:', error)
    res.status(500).json({ error: 'Failed to fetch brands' })
  }
})

app.post('/api/brands', async (req, res) => {
  try {
    const { name, color, platforms, audience, promises, toneSliders, tabooTopics } = req.body
    
    const result = await runQuery(`
      INSERT INTO brands (name, color, audience, promises, tone_friendly, tone_formal, tone_professional, tone_conversational, taboo_topics)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [name, color, audience, promises, toneSliders.friendly, toneSliders.formal, toneSliders.professional, toneSliders.conversational, tabooTopics.join(',')])
    
    // Add platform connections
    if (platforms && platforms.length > 0) {
      for (const platformName of platforms) {
        const platform = await getRow('SELECT id FROM platforms WHERE name = ?', [platformName])
        if (platform) {
          await runQuery(`
            INSERT INTO brand_platforms (brand_id, platform_id)
            VALUES (?, ?)
          `, [result.id, platform.id])
        }
      }
    }
    
    res.json({ id: result.id, message: 'Brand created successfully' })
  } catch (error) {
    console.error('Error creating brand:', error)
    res.status(500).json({ error: 'Failed to create brand' })
  }
})

// Inbox endpoints
app.get('/api/inbox', async (req, res) => {
  try {
    const { brand, platform, status, priority } = req.query
    
    let sql = `
      SELECT i.*, b.name as brand_name, p.name as platform_name
      FROM inbox_items i
      JOIN brands b ON i.brand_id = b.id
      JOIN platforms p ON i.platform_id = p.id
      WHERE 1=1
    `
    const params = []
    
    if (brand) {
      sql += ' AND b.name = ?'
      params.push(brand)
    }
    if (platform) {
      sql += ' AND p.name = ?'
      params.push(platform)
    }
    if (status) {
      sql += ' AND i.status = ?'
      params.push(status)
    }
    if (priority) {
      sql += ' AND i.priority = ?'
      params.push(priority)
    }
    
    sql += ' ORDER BY i.created_at DESC'
    
    const items = await getAll(sql, params)
    
    const formattedItems = items.map(item => ({
      id: item.id,
      brand: item.brand_name,
      platform: item.platform_name,
      type: item.type,
      author: item.author,
      message: item.message,
      rating: item.rating,
      sentiment: item.sentiment,
      priority: item.priority,
      draftReply: item.draft_reply,
      status: item.status,
      assignee: item.assignee,
      escalation: item.escalation_needed,
      postUrl: item.post_url,
      timestamp: new Date(item.created_at)
    }))
    
    res.json(formattedItems)
  } catch (error) {
    console.error('Error fetching inbox items:', error)
    res.status(500).json({ error: 'Failed to fetch inbox items' })
  }
})

app.post('/api/inbox', async (req, res) => {
  try {
    const { brand, platform, type, author, message, rating, sentiment, priority, draftReply } = req.body
    
    const brandRow = await getRow('SELECT id FROM brands WHERE name = ?', [brand])
    const platformRow = await getRow('SELECT id FROM platforms WHERE name = ?', [platform])
    
    if (!brandRow || !platformRow) {
      return res.status(400).json({ error: 'Invalid brand or platform' })
    }
    
    const result = await runQuery(`
      INSERT INTO inbox_items (brand_id, platform_id, type, author, message, rating, sentiment, priority, draft_reply)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [brandRow.id, platformRow.id, type, author, message, rating, sentiment, priority, draftReply])
    
    res.json({ id: result.id, message: 'Inbox item created successfully' })
  } catch (error) {
    console.error('Error creating inbox item:', error)
    res.status(500).json({ error: 'Failed to create inbox item' })
  }
})

app.put('/api/inbox/:id', async (req, res) => {
  try {
    const { id } = req.params
    const { status, draftReply, assignee, escalation } = req.body
    
    const updates = []
    const params = []
    
    if (status) {
      updates.push('status = ?')
      params.push(status)
    }
    if (draftReply) {
      updates.push('draft_reply = ?')
      params.push(draftReply)
    }
    if (assignee) {
      updates.push('assignee = ?')
      params.push(assignee)
    }
    if (escalation !== undefined) {
      updates.push('escalation_needed = ?')
      params.push(escalation)
    }
    
    updates.push('updated_at = CURRENT_TIMESTAMP')
    params.push(id)
    
    await runQuery(`
      UPDATE inbox_items 
      SET ${updates.join(', ')}
      WHERE id = ?
    `, params)
    
    res.json({ message: 'Inbox item updated successfully' })
  } catch (error) {
    console.error('Error updating inbox item:', error)
    res.status(500).json({ error: 'Failed to update inbox item' })
  }
})

// Content calendar endpoints
app.get('/api/calendar', async (req, res) => {
  try {
    const { brand, status } = req.query
    
    let sql = `
      SELECT c.*, b.name as brand_name,
             GROUP_CONCAT(p.name) as platforms
      FROM content_calendar c
      JOIN brands b ON c.brand_id = b.id
      LEFT JOIN content_platforms cp ON c.id = cp.content_id
      LEFT JOIN platforms p ON cp.platform_id = p.id
      WHERE 1=1
    `
    const params = []
    
    if (brand) {
      sql += ' AND b.name = ?'
      params.push(brand)
    }
    if (status) {
      sql += ' AND c.status = ?'
      params.push(status)
    }
    
    sql += ' GROUP BY c.id ORDER BY c.publish_date ASC'
    
    const posts = await getAll(sql, params)
    
    const formattedPosts = posts.map(post => ({
      id: post.id,
      brand: post.brand_name,
      title: post.title,
      masterCopy: post.master_copy,
      variations: {
        instagram: post.instagram_variation,
        linkedin: post.linkedin_variation,
        twitter: post.twitter_variation,
        facebook: post.facebook_variation,
        youtube: post.youtube_variation
      },
      assetUrl: post.asset_url,
      cta: post.cta,
      tags: post.tags,
      publishDate: new Date(post.publish_date),
      status: post.status,
      approver: post.approver,
      publishedUrl: post.published_url,
      platforms: post.platforms ? post.platforms.split(',') : []
    }))
    
    res.json(formattedPosts)
  } catch (error) {
    console.error('Error fetching calendar:', error)
    res.status(500).json({ error: 'Failed to fetch calendar' })
  }
})

app.post('/api/calendar', async (req, res) => {
  try {
    const { brand, title, masterCopy, variations, platforms, publishDate, status } = req.body
    
    const brandRow = await getRow('SELECT id FROM brands WHERE name = ?', [brand])
    if (!brandRow) {
      return res.status(400).json({ error: 'Invalid brand' })
    }
    
    const result = await runQuery(`
      INSERT INTO content_calendar (brand_id, title, master_copy, instagram_variation, linkedin_variation, twitter_variation, facebook_variation, youtube_variation, publish_date, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `, [
      brandRow.id, title, masterCopy, 
      variations.instagram, variations.linkedin, variations.twitter, variations.facebook, variations.youtube,
      publishDate, status || 'draft'
    ])
    
    // Add platform connections
    if (platforms && platforms.length > 0) {
      for (const platformName of platforms) {
        const platform = await getRow('SELECT id FROM platforms WHERE name = ?', [platformName])
        if (platform) {
          await runQuery(`
            INSERT INTO content_platforms (content_id, platform_id, variation)
            VALUES (?, ?, ?)
          `, [result.id, platform.id, variations[platformName.toLowerCase()]])
        }
      }
    }
    
    res.json({ id: result.id, message: 'Content created successfully' })
  } catch (error) {
    console.error('Error creating content:', error)
    res.status(500).json({ error: 'Failed to create content' })
  }
})

// Metrics endpoints
app.get('/api/metrics', async (req, res) => {
  try {
    const { brand, platform, days = 30 } = req.query
    
    let sql = `
      SELECT m.*, b.name as brand_name, p.name as platform_name
      FROM metrics m
      JOIN brands b ON m.brand_id = b.id
      JOIN platforms p ON m.platform_id = p.id
      WHERE m.date >= date('now', '-${days} days')
    `
    const params = []
    
    if (brand) {
      sql += ' AND b.name = ?'
      params.push(brand)
    }
    if (platform) {
      sql += ' AND p.name = ?'
      params.push(platform)
    }
    
    sql += ' ORDER BY m.date DESC'
    
    const metrics = await getAll(sql, params)
    
    const formattedMetrics = metrics.map(metric => ({
      id: metric.id,
      brand: metric.brand_name,
      platform: metric.platform_name,
      date: metric.date,
      followers: metric.followers,
      reach: metric.reach,
      impressions: metric.impressions,
      engagement: metric.engagement,
      engagementRate: metric.engagement_rate,
      clicks: metric.clicks,
      ctr: metric.ctr,
      avgResponseTime: metric.avg_response_time,
      reviewsCount: metric.reviews_count,
      avgRating: metric.avg_rating,
      topContentUrl: metric.top_content_url
    }))
    
    res.json(formattedMetrics)
  } catch (error) {
    console.error('Error fetching metrics:', error)
    res.status(500).json({ error: 'Failed to fetch metrics' })
  }
})

// Response templates endpoints
app.get('/api/templates', async (req, res) => {
  try {
    const { brand } = req.query
    
    let sql = `
      SELECT rt.*, b.name as brand_name
      FROM response_templates rt
      JOIN brands b ON rt.brand_id = b.id
      WHERE 1=1
    `
    const params = []
    
    if (brand) {
      sql += ' AND b.name = ?'
      params.push(brand)
    }
    
    sql += ' ORDER BY rt.type, rt.id'
    
    const templates = await getAll(sql, params)
    
    const formattedTemplates = templates.map(template => ({
      id: template.id,
      brand: template.brand_name,
      type: template.type,
      triggerKeywords: template.trigger_keywords,
      shortReply: template.short_reply,
      longReply: template.long_reply,
      cta: template.cta,
      escalationOwner: template.escalation_owner
    }))
    
    res.json(formattedTemplates)
  } catch (error) {
    console.error('Error fetching templates:', error)
    res.status(500).json({ error: 'Failed to fetch templates' })
  }
})

// Seed database endpoint (for development)
app.post('/api/seed', async (req, res) => {
  try {
    await seedDatabase()
    res.json({ message: 'Database seeded successfully' })
  } catch (error) {
    console.error('Error seeding database:', error)
    res.status(500).json({ error: 'Failed to seed database' })
  }
})

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
  console.log(`📊 API endpoints available at http://localhost:${PORT}/api`)
})

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🛑 Shutting down server...')
  await closeDatabase()
  process.exit(0)
})

process.on('SIGTERM', async () => {
  console.log('\n🛑 Shutting down server...')
  await closeDatabase()
  process.exit(0)
})
