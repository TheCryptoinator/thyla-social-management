import { runQuery, getRow } from './database.js'

export async function seedDatabase() {
  console.log('🌱 Seeding database...')

  try {
    // Insert platforms
    const platforms = [
      { name: 'Instagram', icon: '📷', color: '#E4405F' },
      { name: 'Facebook', icon: '👤', color: '#4267B2' },
      { name: 'Twitter', icon: '🐦', color: '#1DA1F2' },
      { name: 'LinkedIn', icon: '💼', color: '#0077B5' },
      { name: 'Discord', icon: '💬', color: '#5865F2' },
      { name: 'Trustpilot', icon: '⭐', color: '#00B67A' },
      { name: 'Google Reviews', icon: '🔍', color: '#4285F4' },
      { name: 'YouTube', icon: '📺', color: '#FF0000' }
    ]

    for (const platform of platforms) {
      await runQuery(`
        INSERT OR IGNORE INTO platforms (name, icon, color)
        VALUES (?, ?, ?)
      `, [platform.name, platform.icon, platform.color])
    }

    // Insert brands
    const brands = [
      {
        name: 'COMIT Capital',
        color: '#0EA5E9',
        audience: 'Investors, financial professionals, entrepreneurs',
        promises: 'Strategic investment insights, transparent communication, long-term value creation',
        tone_friendly: 7,
        tone_formal: 6,
        tone_professional: 9,
        tone_conversational: 5,
        taboo_topics: 'Political opinions,Unverified claims,Guaranteed returns',
        platforms: ['Instagram', 'LinkedIn', 'Discord']
      },
      {
        name: 'Brand 2',
        color: '#10B981',
        audience: 'Tech-savvy consumers, early adopters',
        promises: 'Innovation, quality, customer satisfaction',
        tone_friendly: 8,
        tone_formal: 4,
        tone_professional: 7,
        tone_conversational: 8,
        taboo_topics: 'Competitor bashing,Price discussions',
        platforms: ['Instagram', 'Facebook', 'Twitter']
      },
      {
        name: 'Brand 3',
        color: '#F59E0B',
        audience: 'Business professionals, decision makers',
        promises: 'Expertise, reliability, results',
        tone_friendly: 6,
        tone_formal: 8,
        tone_professional: 9,
        tone_conversational: 4,
        taboo_topics: 'Personal opinions,Unsubstantiated claims',
        platforms: ['LinkedIn', 'Twitter']
      }
    ]

    for (const brand of brands) {
      const result = await runQuery(`
        INSERT OR IGNORE INTO brands (name, color, audience, promises, tone_friendly, tone_formal, tone_professional, tone_conversational, taboo_topics)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [brand.name, brand.color, brand.audience, brand.promises, brand.tone_friendly, brand.tone_formal, brand.tone_professional, brand.tone_conversational, brand.taboo_topics])

      // Connect platforms to brand
      const brandId = result.id || (await getRow('SELECT id FROM brands WHERE name = ?', [brand.name])).id
      
      for (const platformName of brand.platforms) {
        const platform = await getRow('SELECT id FROM platforms WHERE name = ?', [platformName])
        if (platform) {
          await runQuery(`
            INSERT OR IGNORE INTO brand_platforms (brand_id, platform_id)
            VALUES (?, ?)
          `, [brandId, platform.id])
        }
      }
    }

    // Insert sample inbox items
    const inboxItems = [
      {
        brand: 'COMIT Capital',
        platform: 'Instagram',
        type: 'comment',
        author: 'john_doe',
        message: 'Great post! Can you share more details about your investment strategy?',
        sentiment: 'positive',
        priority: 'normal',
        draftReply: 'Thanks for your interest! Our investment strategy focuses on long-term value creation. DM us for more details.',
        status: 'needs_review'
      },
      {
        brand: 'COMIT Capital',
        platform: 'Trustpilot',
        type: 'review',
        author: 'Sarah M.',
        rating: 2,
        message: 'Disappointed with the response time to my inquiry. Took over a week.',
        sentiment: 'negative',
        priority: 'critical',
        draftReply: 'We sincerely apologize for the delayed response. This is not the experience we want to provide. Please DM us your case number so we can resolve this immediately.',
        status: 'needs_review'
      },
      {
        brand: 'Brand 2',
        platform: 'Facebook',
        type: 'dm',
        author: 'Emma Wilson',
        message: 'Do you ship internationally?',
        sentiment: 'neutral',
        priority: 'normal',
        draftReply: 'Yes! We ship worldwide. Shipping costs are calculated at checkout.',
        status: 'needs_review'
      },
      {
        brand: 'Brand 3',
        platform: 'LinkedIn',
        type: 'comment',
        author: 'Michael Chen',
        message: 'This insight is incredibly valuable. Looking forward to more content like this!',
        sentiment: 'positive',
        priority: 'normal',
        draftReply: 'Thank you Michael! Make sure to follow us for regular insights and updates.',
        status: 'approved'
      },
      {
        brand: 'COMIT Capital',
        platform: 'Discord',
        type: 'message',
        author: 'Alex_Investor',
        message: 'What are your thoughts on the current market volatility?',
        sentiment: 'neutral',
        priority: 'priority',
        draftReply: 'Great question! Market volatility presents both challenges and opportunities. We focus on fundamental analysis and long-term value. Join our weekly market discussion on Fridays!',
        status: 'needs_review'
      }
    ]

    for (const item of inboxItems) {
      const brand = await getRow('SELECT id FROM brands WHERE name = ?', [item.brand])
      const platform = await getRow('SELECT id FROM platforms WHERE name = ?', [item.platform])
      
      if (brand && platform) {
        await runQuery(`
          INSERT OR IGNORE INTO inbox_items (brand_id, platform_id, type, author, message, rating, sentiment, priority, draft_reply, status)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [brand.id, platform.id, item.type, item.author, item.message, item.rating, item.sentiment, item.priority, item.draftReply, item.status])
      }
    }

    // Insert sample content calendar
    const contentItems = [
      {
        brand: 'COMIT Capital',
        title: 'Q4 Investment Tips',
        masterCopy: 'As we approach Q4, here are 5 investment strategies to consider for the end of the year...',
        variations: {
          instagram: 'Q4 is here! 📈 5 investment strategies you need to know... #Investing #Finance #Q4',
          linkedin: 'As we approach Q4, strategic investors should consider these 5 approaches to optimize their portfolios and prepare for the new year.',
          twitter: 'Q4 Investment Playbook: 5 strategies for smart investors 💡 #Investing #Q4',
          facebook: 'Q4 is approaching! What investment strategies are you considering? Here are 5 approaches we recommend...',
          youtube: 'Q4 Investment Strategy Guide - 5 Tips for Smart Investors'
        },
        platforms: ['Instagram', 'LinkedIn', 'Twitter'],
        publishDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        status: 'needs_approval'
      },
      {
        brand: 'Brand 2',
        title: 'New Product Launch',
        masterCopy: 'Introducing our latest innovation - designed with you in mind.',
        variations: {
          instagram: '✨ NEW LAUNCH ✨ Meet our latest innovation! Link in bio 🔗 #NewProduct #Innovation',
          facebook: 'Exciting news! Our newest product is here. Check it out →',
          twitter: '🚀 Just launched! Our latest innovation is now available. Check it out! #NewProduct'
        },
        platforms: ['Instagram', 'Facebook', 'Twitter'],
        publishDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
        status: 'scheduled'
      },
      {
        brand: 'Brand 3',
        title: 'Industry Insights: Market Trends',
        masterCopy: 'The latest market trends show significant shifts in consumer behavior and business strategies.',
        variations: {
          linkedin: 'The latest market trends reveal significant shifts in consumer behavior and business strategies. Here\'s what industry leaders need to know.',
          twitter: 'Market trends are shifting rapidly. Here\'s what business leaders need to watch 👀 #MarketTrends'
        },
        platforms: ['LinkedIn', 'Twitter'],
        publishDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        status: 'draft'
      }
    ]

    for (const content of contentItems) {
      const brand = await getRow('SELECT id FROM brands WHERE name = ?', [content.brand])
      
      if (brand) {
        const result = await runQuery(`
          INSERT OR IGNORE INTO content_calendar (brand_id, title, master_copy, instagram_variation, linkedin_variation, twitter_variation, facebook_variation, youtube_variation, publish_date, status)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          brand.id, content.title, content.masterCopy,
          content.variations.instagram, content.variations.linkedin, content.variations.twitter,
          content.variations.facebook, content.variations.youtube,
          content.publishDate.toISOString(), content.status
        ])

        // Connect platforms to content
        const contentId = result.id || (await getRow('SELECT id FROM content_calendar WHERE title = ? AND brand_id = ?', [content.title, brand.id])).id
        
        for (const platformName of content.platforms) {
          const platform = await getRow('SELECT id FROM platforms WHERE name = ?', [platformName])
          if (platform) {
            await runQuery(`
              INSERT OR IGNORE INTO content_platforms (content_id, platform_id, variation)
              VALUES (?, ?, ?)
            `, [contentId, platform.id, content.variations[platformName.toLowerCase()]])
          }
        }
      }
    }

    // Insert response templates
    const templates = [
      {
        brand: 'COMIT Capital',
        type: 'praise',
        triggerKeywords: 'thank you,great post,love this,amazing,excellent',
        shortReply: 'Thank you! We appreciate your support.',
        longReply: 'Thank you so much! We\'re glad you found this valuable. Make sure to follow us for more insights.',
        cta: 'Follow for more',
        escalationOwner: null
      },
      {
        brand: 'COMIT Capital',
        type: 'complaint',
        triggerKeywords: 'disappointed,unhappy,issue,problem,bad experience',
        shortReply: 'We sincerely apologize. Please DM us to resolve this.',
        longReply: 'We sincerely apologize for this experience. This is not up to our standards. Please send us a DM with your details so we can make this right immediately.',
        cta: 'DM us',
        escalationOwner: 'Kyllie/Erin'
      },
      {
        brand: 'COMIT Capital',
        type: 'pricing',
        triggerKeywords: 'price,cost,how much,fee,investment minimum',
        shortReply: 'DM us for personalized pricing details.',
        longReply: 'Thanks for your interest! Our pricing is tailored to your specific needs. Please DM us with more details about your situation, and we\'ll provide you with a personalized quote.',
        cta: 'DM for quote',
        escalationOwner: 'Sales Team'
      }
    ]

    for (const template of templates) {
      const brand = await getRow('SELECT id FROM brands WHERE name = ?', [template.brand])
      
      if (brand) {
        await runQuery(`
          INSERT OR IGNORE INTO response_templates (brand_id, type, trigger_keywords, short_reply, long_reply, cta, escalation_owner)
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `, [brand.id, template.type, template.triggerKeywords, template.shortReply, template.longReply, template.cta, template.escalationOwner])
      }
    }

    // Insert sample metrics
    const metrics = []
    const comitBrand = await getRow('SELECT id FROM brands WHERE name = ?', ['COMIT Capital'])
    const instagram = await getRow('SELECT id FROM platforms WHERE name = ?', ['Instagram'])
    const linkedin = await getRow('SELECT id FROM platforms WHERE name = ?', ['LinkedIn'])

    if (comitBrand && instagram && linkedin) {
      // Generate metrics for the last 30 days
      for (let i = 0; i < 30; i++) {
        const date = new Date()
        date.setDate(date.getDate() - i)
        const dateStr = date.toISOString().split('T')[0]

        // Instagram metrics
        await runQuery(`
          INSERT OR IGNORE INTO metrics (brand_id, platform_id, date, followers, reach, impressions, engagement, engagement_rate, clicks, ctr, avg_response_time, reviews_count, avg_rating)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          comitBrand.id, instagram.id, dateStr,
          12000 + Math.floor(Math.random() * 1000), // followers
          15000 + Math.floor(Math.random() * 5000), // reach
          20000 + Math.floor(Math.random() * 8000), // impressions
          800 + Math.floor(Math.random() * 400), // engagement
          5.5 + Math.random() * 2, // engagement rate
          200 + Math.floor(Math.random() * 100), // clicks
          1.2 + Math.random() * 0.8, // ctr
          '1.2h', // avg response time
          2 + Math.floor(Math.random() * 3), // reviews count
          4.2 + Math.random() * 0.6 // avg rating
        ])

        // LinkedIn metrics
        await runQuery(`
          INSERT OR IGNORE INTO metrics (brand_id, platform_id, date, followers, reach, impressions, engagement, engagement_rate, clicks, ctr, avg_response_time, reviews_count, avg_rating)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [
          comitBrand.id, linkedin.id, dateStr,
          8500 + Math.floor(Math.random() * 500), // followers
          12000 + Math.floor(Math.random() * 3000), // reach
          18000 + Math.floor(Math.random() * 5000), // impressions
          600 + Math.floor(Math.random() * 300), // engagement
          4.8 + Math.random() * 1.5, // engagement rate
          150 + Math.floor(Math.random() * 80), // clicks
          0.9 + Math.random() * 0.5, // ctr
          '1.5h', // avg response time
          1 + Math.floor(Math.random() * 2), // reviews count
          4.5 + Math.random() * 0.4 // avg rating
        ])
      }
    }

    console.log('✅ Database seeded successfully!')
  } catch (error) {
    console.error('❌ Error seeding database:', error)
    throw error
  }
}

// Run seeding if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  seedDatabase()
    .then(() => {
      console.log('Seeding completed')
      process.exit(0)
    })
    .catch((error) => {
      console.error('Seeding failed:', error)
      process.exit(1)
    })
}
