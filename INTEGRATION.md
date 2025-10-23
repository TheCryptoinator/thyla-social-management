# Integration Guide

## Connecting Your Social Management System

This guide explains how to connect the React frontend with your automation tools and data sources.

---

## Table of Contents

1. [Make.com Automations](#makecom-automations)
2. [Notion Integration](#notion-integration)
3. [ChatGPT API](#chatgpt-api)
4. [Social Platform APIs](#social-platform-apis)
5. [WhatsApp & Slack](#whatsapp--slack)
6. [Analytics & Reporting](#analytics--reporting)

---

## Make.com Automations

### Setup Overview

1. Create scenarios in Make.com for each automation
2. Set up webhooks to receive data from platforms
3. Configure HTTP modules to call your backend API
4. Store data in your database or Google Sheets

### Scenario 1: Inbox Watcher

**Trigger**: Every 5 minutes (Schedule)

**Steps**:
1. **Instagram Module**: Get new comments and DMs
2. **LinkedIn Module**: Get new comments and messages
3. **Twitter Module**: Get mentions and DMs
4. **Facebook Module**: Get comments and messages
5. **Discord Module**: Get new messages (if applicable)
6. **ChatGPT Module**: Generate reply draft for each message
7. **HTTP Module**: POST to your API endpoint
   ```json
   POST /api/inbox
   {
     "brand": "COMIT Capital",
     "platform": "Instagram",
     "type": "comment",
     "author": "username",
     "message": "Original message text",
     "sentiment": "positive", // from AI analysis
     "priority": "normal",
     "draftReply": "AI generated reply",
     "timestamp": "2024-10-23T10:30:00Z"
   }
   ```

### Scenario 2: Content Publisher

**Trigger**: Watch your database for approved posts

**Steps**:
1. **Database/Sheets Module**: Get posts with status = "scheduled"
2. **Filter**: Only posts where publishDate <= now
3. **Router**: Split by platform
4. **Instagram Module**: Publish to Instagram
5. **LinkedIn Module**: Publish to LinkedIn
6. **Twitter Module**: Publish to Twitter
7. **Facebook Module**: Publish to Facebook
8. **Update Database**: Set status = "published"

### Scenario 3: Monthly Report Generator

**Trigger**: 1st day of month at 9:00 AM

**Steps**:
1. **Google Sheets**: Get last month's metrics
2. **ChatGPT**: Generate insights summary using prompt
3. **Looker Studio API**: Export report as PDF
4. **Email**: Send to stakeholders
5. **WhatsApp API**: Send summary via WhatsApp

---

## Notion Integration

### Setup

1. Create a Notion integration at https://www.notion.so/my-integrations
2. Get your API key
3. Share your databases with the integration

### Databases to Create

#### Content Calendar Database
```
Properties:
- Brand (Select)
- Title (Title)
- Master Copy (Text)
- Instagram Variation (Text)
- LinkedIn Variation (Text)
- Twitter Variation (Text)
- Facebook Variation (Text)
- Publish Date (Date)
- Status (Select: Draft, Needs Approval, Scheduled, Published)
- Platforms (Multi-select)
```

#### Brand Voice Card Database
```
Properties:
- Brand (Title)
- Audience (Text)
- Promises (Text)
- Tone Friendly (Number 1-10)
- Tone Formal (Number 1-10)
- Tone Professional (Number 1-10)
- Taboo Topics (Multi-select)
```

#### Response Library Database
```
Properties:
- Type (Select)
- Trigger Keywords (Text)
- Short Reply (Text)
- Long Reply (Text)
- CTA (Text)
- Escalation Owner (Select)
```

### API Endpoints to Implement

```javascript
// Fetch content calendar
GET /api/notion/calendar?brand=COMIT%20Capital

// Create new post
POST /api/notion/posts
{
  "brand": "COMIT Capital",
  "title": "New Post",
  "masterCopy": "Content...",
  "variations": {
    "instagram": "IG version...",
    "linkedin": "LI version..."
  },
  "publishDate": "2024-10-25T10:00:00Z",
  "platforms": ["Instagram", "LinkedIn"]
}

// Get brand voice
GET /api/notion/brand-voice/:brandId

// Get response templates
GET /api/notion/responses?brand=COMIT%20Capital
```

---

## ChatGPT API

### Setup

1. Get API key from https://platform.openai.com
2. Choose model: `gpt-4` or `gpt-3.5-turbo`
3. Implement in your backend

### Reply Draft Generation

```javascript
// Backend endpoint: POST /api/ai/draft-reply

const response = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [
    {
      role: "system",
      content: `You write social replies for ${brand.name}. 
      Audience: ${brand.audience}. 
      Tone: friendly ${brand.toneFriendly}/10, formal ${brand.toneFormal}/10. 
      Don'ts: ${brand.tabooTopics.join(', ')}. 
      If complaint: acknowledge → one-line fix → move to DM with exact ask.
      If praise: thank → micro-CTA. 
      Keep ≤2 sentences.`
    },
    {
      role: "user",
      content: `Platform: ${platform}
      Post: "${postTitle}"
      Message from ${author}: "${message}"
      Generate a reply.`
    }
  ],
  temperature: 0.7,
  max_tokens: 150
})

const draftReply = response.choices[0].message.content
```

### Platform Variation Generation

```javascript
// Backend endpoint: POST /api/ai/generate-variations

const response = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [
    {
      role: "system",
      content: `Generate platform-specific content variations.`
    },
    {
      role: "user",
      content: `Master content: "${masterCopy}"
      Brand: ${brand.name}
      Generate variations for:
      - Instagram: 1 hook + body + 3 hashtags
      - LinkedIn: 2-sentence insight + CTA
      - Twitter: 1-liner ≤280 chars + 1 hashtag
      - Facebook: conversational + question CTA`
    }
  ],
  temperature: 0.8
})
```

### Monthly Insights Generation

```javascript
// Backend endpoint: POST /api/ai/monthly-summary

const response = await openai.chat.completions.create({
  model: "gpt-4",
  messages: [
    {
      role: "system",
      content: `You are a social analytics strategist.`
    },
    {
      role: "user",
      content: `Using these metrics:
      ${JSON.stringify(monthlyMetrics)}
      
      Write a concise, client-ready 1-page summary:
      - Wins (with % deltas)
      - Issues (with likely causes)
      - 3 actions for next month (priority-ordered)
      - Top 5 posts: what made them work
      - Best posting windows per platform
      Keep to 200-250 words, professional tone.`
    }
  ],
  temperature: 0.7
})
```

---

## Social Platform APIs

### Instagram Graph API

```javascript
// Get comments on recent posts
GET https://graph.facebook.com/v18.0/{post-id}/comments
?access_token={access-token}
&fields=id,text,username,timestamp

// Reply to comment
POST https://graph.facebook.com/v18.0/{comment-id}/replies
?message={reply-text}
&access_token={access-token}

// Publish post
POST https://graph.facebook.com/v18.0/{instagram-account-id}/media
?image_url={image-url}
&caption={caption}
&access_token={access-token}
```

### LinkedIn API

```javascript
// Get posts
GET https://api.linkedin.com/v2/ugcPosts
Headers: Authorization: Bearer {access-token}

// Create post
POST https://api.linkedin.com/v2/ugcPosts
{
  "author": "urn:li:person:{person-id}",
  "lifecycleState": "PUBLISHED",
  "specificContent": {
    "com.linkedin.ugc.ShareContent": {
      "shareCommentary": {
        "text": "Post content"
      }
    }
  }
}
```

### Twitter (X) API v2

```javascript
// Get mentions
GET https://api.twitter.com/2/users/{id}/mentions
Headers: Authorization: Bearer {bearer-token}

// Reply to tweet
POST https://api.twitter.com/2/tweets
{
  "text": "Reply text",
  "reply": {
    "in_reply_to_tweet_id": "{tweet-id}"
  }
}
```

### Facebook Graph API

```javascript
// Get page posts
GET https://graph.facebook.com/v18.0/{page-id}/posts
?access_token={page-access-token}
&fields=id,message,created_time,comments

// Create post
POST https://graph.facebook.com/v18.0/{page-id}/feed
?message={message}
&access_token={page-access-token}
```

---

## WhatsApp & Slack

### WhatsApp Business API

```javascript
// Send message via WhatsApp Cloud API
POST https://graph.facebook.com/v18.0/{phone-number-id}/messages
{
  "messaging_product": "whatsapp",
  "to": "{recipient-phone}",
  "type": "text",
  "text": {
    "body": "🚨 Critical: New 2-star review requires immediate attention.\n\nReview: '{review-text}'\n\nDraft reply: '{ai-draft}'\n\nApprove: [link]"
  }
}

// Send approval button
{
  "type": "interactive",
  "interactive": {
    "type": "button",
    "body": {
      "text": "Approve this reply?"
    },
    "action": {
      "buttons": [
        {"type": "reply", "reply": {"id": "approve", "title": "✅ Approve"}},
        {"type": "reply", "reply": {"id": "edit", "title": "✏️ Edit"}}
      ]
    }
  }
}
```

### Slack Webhooks

```javascript
// Send notification to Slack
POST https://hooks.slack.com/services/{your-webhook-url}
{
  "text": "New urgent message requires review",
  "blocks": [
    {
      "type": "section",
      "text": {
        "type": "mrkdwn",
        "text": "*New Urgent Message* 🚨\n\n*Brand:* COMIT Capital\n*Platform:* Instagram\n*From:* @username\n*Message:* \"{message}\"\n\n*AI Draft:* \"{draft}\""
      }
    },
    {
      "type": "actions",
      "elements": [
        {
          "type": "button",
          "text": {"type": "plain_text", "text": "Review in App"},
          "url": "https://your-app.com/inbox/123"
        }
      ]
    }
  ]
}
```

---

## Analytics & Reporting

### Google Sheets Integration

```javascript
// Setup: Use Google Sheets API or Make.com Google Sheets module

// Append metrics row
POST /api/sheets/metrics
{
  "date": "2024-10-23",
  "brand": "COMIT Capital",
  "platform": "Instagram",
  "followers": 12450,
  "reach": 18200,
  "impressions": 24500,
  "engagement": 1834,
  "engagementRate": 7.5,
  "avgResponseTime": "1.2h"
}
```

### Looker Studio Connection

1. Connect Google Sheets as data source
2. Create dashboard template
3. Use Looker Studio API to export PDF

```javascript
// Export report
GET https://lookerstudio.google.com/reporting/{report-id}/export?format=pdf
```

---

## Environment Setup

### Backend .env

```env
# Social APIs
INSTAGRAM_ACCESS_TOKEN=
FACEBOOK_PAGE_TOKEN=
LINKEDIN_ACCESS_TOKEN=
TWITTER_BEARER_TOKEN=

# Notion
NOTION_API_KEY=
NOTION_CALENDAR_DB=
NOTION_BRAND_VOICE_DB=

# OpenAI
OPENAI_API_KEY=

# WhatsApp
WHATSAPP_PHONE_ID=
WHATSAPP_ACCESS_TOKEN=

# Slack
SLACK_WEBHOOK_URL=

# Database
DATABASE_URL=postgresql://...

# Google
GOOGLE_SHEETS_API_KEY=
LOOKER_STUDIO_API_KEY=
```

---

## Testing Integrations

### Test Checklist

- [ ] Instagram comments flow to inbox
- [ ] AI drafts generate correctly
- [ ] Approvals update status
- [ ] Posts publish to all platforms
- [ ] WhatsApp notifications send
- [ ] Metrics collect nightly
- [ ] Monthly reports generate
- [ ] Brand voice loads from Notion

### Debug Tools

- Make.com execution history
- Browser DevTools Network tab
- Backend API logs
- Platform API status pages

---

## Go Live Checklist

1. [ ] Connect all platform accounts
2. [ ] Configure Make.com scenarios
3. [ ] Set up Notion databases
4. [ ] Add ChatGPT API key
5. [ ] Configure WhatsApp Business API
6. [ ] Set up Slack webhooks
7. [ ] Create brand voice cards
8. [ ] Add response templates
9. [ ] Test end-to-end workflows
10. [ ] Train team on system
11. [ ] Set up monitoring/alerts
12. [ ] Document SOP for team

---

Need help? Check platform docs:
- [Make.com](https://www.make.com/en/help)
- [Meta for Developers](https://developers.facebook.com)
- [LinkedIn API](https://learn.microsoft.com/en-us/linkedin/)
- [OpenAI API](https://platform.openai.com/docs)
- [Notion API](https://developers.notion.com)

