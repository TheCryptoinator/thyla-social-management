import sqlite3 from 'sqlite3'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

// Create database connection
const dbPath = join(__dirname, 'thyla.db')
const db = new sqlite3.Database(dbPath)

// Initialize database with tables
export function initDatabase() {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Brands table
      db.run(`
        CREATE TABLE IF NOT EXISTS brands (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL UNIQUE,
          color TEXT NOT NULL,
          audience TEXT,
          promises TEXT,
          tone_friendly INTEGER DEFAULT 7,
          tone_formal INTEGER DEFAULT 6,
          tone_professional INTEGER DEFAULT 9,
          tone_conversational INTEGER DEFAULT 5,
          taboo_topics TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `)

      // Platforms table
      db.run(`
        CREATE TABLE IF NOT EXISTS platforms (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL UNIQUE,
          icon TEXT,
          color TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `)

      // Brand platforms junction table
      db.run(`
        CREATE TABLE IF NOT EXISTS brand_platforms (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          brand_id INTEGER NOT NULL,
          platform_id INTEGER NOT NULL,
          access_token TEXT,
          is_active BOOLEAN DEFAULT 1,
          last_sync DATETIME,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (brand_id) REFERENCES brands (id) ON DELETE CASCADE,
          FOREIGN KEY (platform_id) REFERENCES platforms (id) ON DELETE CASCADE,
          UNIQUE(brand_id, platform_id)
        )
      `)

      // Inbox items table
      db.run(`
        CREATE TABLE IF NOT EXISTS inbox_items (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          brand_id INTEGER NOT NULL,
          platform_id INTEGER NOT NULL,
          type TEXT NOT NULL, -- comment, dm, review, mention
          author TEXT NOT NULL,
          message TEXT NOT NULL,
          rating INTEGER, -- for reviews
          sentiment TEXT DEFAULT 'neutral', -- positive, negative, neutral
          priority TEXT DEFAULT 'normal', -- critical, priority, normal
          draft_reply TEXT,
          status TEXT DEFAULT 'needs_review', -- needs_review, approved, sent
          assignee TEXT,
          escalation_needed BOOLEAN DEFAULT 0,
          post_url TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (brand_id) REFERENCES brands (id) ON DELETE CASCADE,
          FOREIGN KEY (platform_id) REFERENCES platforms (id) ON DELETE CASCADE
        )
      `)

      // Content calendar table
      db.run(`
        CREATE TABLE IF NOT EXISTS content_calendar (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          brand_id INTEGER NOT NULL,
          title TEXT NOT NULL,
          master_copy TEXT NOT NULL,
          instagram_variation TEXT,
          linkedin_variation TEXT,
          twitter_variation TEXT,
          facebook_variation TEXT,
          youtube_variation TEXT,
          asset_url TEXT,
          cta TEXT,
          tags TEXT,
          publish_date DATETIME NOT NULL,
          status TEXT DEFAULT 'draft', -- draft, needs_approval, scheduled, published
          approver TEXT,
          published_url TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (brand_id) REFERENCES brands (id) ON DELETE CASCADE
        )
      `)

      // Content platforms junction table
      db.run(`
        CREATE TABLE IF NOT EXISTS content_platforms (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          content_id INTEGER NOT NULL,
          platform_id INTEGER NOT NULL,
          variation TEXT,
          scheduled_date DATETIME,
          published_date DATETIME,
          status TEXT DEFAULT 'pending', -- pending, scheduled, published, failed
          FOREIGN KEY (content_id) REFERENCES content_calendar (id) ON DELETE CASCADE,
          FOREIGN KEY (platform_id) REFERENCES platforms (id) ON DELETE CASCADE
        )
      `)

      // Response templates table
      db.run(`
        CREATE TABLE IF NOT EXISTS response_templates (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          brand_id INTEGER NOT NULL,
          type TEXT NOT NULL, -- praise, complaint, pricing, general
          trigger_keywords TEXT NOT NULL,
          short_reply TEXT NOT NULL,
          long_reply TEXT NOT NULL,
          cta TEXT,
          escalation_owner TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (brand_id) REFERENCES brands (id) ON DELETE CASCADE
        )
      `)

      // Metrics table
      db.run(`
        CREATE TABLE IF NOT EXISTS metrics (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          brand_id INTEGER NOT NULL,
          platform_id INTEGER NOT NULL,
          date DATE NOT NULL,
          followers INTEGER DEFAULT 0,
          reach INTEGER DEFAULT 0,
          impressions INTEGER DEFAULT 0,
          engagement INTEGER DEFAULT 0,
          engagement_rate REAL DEFAULT 0,
          clicks INTEGER DEFAULT 0,
          ctr REAL DEFAULT 0,
          avg_response_time TEXT,
          reviews_count INTEGER DEFAULT 0,
          avg_rating REAL DEFAULT 0,
          top_content_url TEXT,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (brand_id) REFERENCES brands (id) ON DELETE CASCADE,
          FOREIGN KEY (platform_id) REFERENCES platforms (id) ON DELETE CASCADE,
          UNIQUE(brand_id, platform_id, date)
        )
      `)

      // Create indexes for better performance
      db.run(`CREATE INDEX IF NOT EXISTS idx_inbox_brand_platform ON inbox_items(brand_id, platform_id)`)
      db.run(`CREATE INDEX IF NOT EXISTS idx_inbox_status ON inbox_items(status)`)
      db.run(`CREATE INDEX IF NOT EXISTS idx_inbox_priority ON inbox_items(priority)`)
      db.run(`CREATE INDEX IF NOT EXISTS idx_content_brand ON content_calendar(brand_id)`)
      db.run(`CREATE INDEX IF NOT EXISTS idx_content_status ON content_calendar(status)`)
      db.run(`CREATE INDEX IF NOT EXISTS idx_content_publish_date ON content_calendar(publish_date)`)
      db.run(`CREATE INDEX IF NOT EXISTS idx_metrics_brand_platform_date ON metrics(brand_id, platform_id, date)`)

      console.log('Database initialized successfully')
      resolve()
    })
  })
}

// Helper function to run queries with promises
export function runQuery(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) {
        reject(err)
      } else {
        resolve({ id: this.lastID, changes: this.changes })
      }
    })
  })
}

// Helper function to get single row
export function getRow(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) {
        reject(err)
      } else {
        resolve(row)
      }
    })
  })
}

// Helper function to get all rows
export function getAll(sql, params = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) {
        reject(err)
      } else {
        resolve(rows)
      }
    })
  })
}

// Close database connection
export function closeDatabase() {
  return new Promise((resolve) => {
    db.close((err) => {
      if (err) {
        console.error('Error closing database:', err)
      } else {
        console.log('Database connection closed')
      }
      resolve()
    })
  })
}

export default db
