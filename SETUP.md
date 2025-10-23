# Thyla Social Management - Setup Guide

## Quick Start

Follow these steps to get the application running on your machine:

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React 18
- React Router for navigation
- Tailwind CSS for styling
- Lucide React for icons
- Recharts for data visualization
- date-fns for date formatting

### 2. Start Development Server

```bash
npm run dev
```

The application will open automatically in your browser at `http://localhost:3000`

### 3. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### 4. Preview Production Build

```bash
npm run preview
```

## Features Overview

### 📊 Dashboard
- Real-time metrics overview
- Urgent items requiring immediate attention
- Upcoming scheduled posts
- Brand performance at a glance
- Quick action cards

### 📥 Unified Inbox
- All messages, comments, DMs, and reviews in one place
- AI-generated reply drafts based on brand voice
- Priority filtering (Critical, Priority, Normal)
- Sentiment analysis indicators
- One-click approval and sending
- Brand and platform filters
- Real-time search

### 📅 Content Calendar
- List and calendar view modes
- Platform-specific content variations
- Approval workflow (Draft → Needs Approval → Scheduled → Published)
- Multi-platform scheduling
- Brand filtering
- Visual scheduling grid

### 📈 Analytics & Reports
- Engagement metrics over time
- Reach analysis (organic vs paid)
- Platform distribution charts
- Top performing posts
- AI-generated monthly insights summary
- Exportable reports
- Time range filtering (7d, 30d, 90d, 12m)

### 🏢 Brand Management
- Brand voice card configuration
- Tone guidelines with sliders
- Response template library
- Triage & SLA matrix
- Connected platforms overview
- Taboo topics management
- Target audience definition

## Architecture

### Project Structure

```
src/
├── App.jsx                 # Main app with routing
├── main.jsx               # Entry point
├── index.css              # Global styles and Tailwind
├── components/
│   └── Layout.jsx         # Main layout with sidebar
├── pages/
│   ├── Dashboard.jsx      # Dashboard overview
│   ├── Inbox.jsx          # Unified inbox
│   ├── Calendar.jsx       # Content calendar
│   ├── Analytics.jsx      # Analytics & reports
│   └── Brands.jsx         # Brand management
└── context/
    └── AppContext.jsx     # Global state management
```

### Tech Stack

- **React 18**: Modern UI library with hooks
- **Vite**: Lightning-fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework for beautiful, responsive design
- **React Router**: Client-side routing
- **Recharts**: Composable charting library
- **Lucide React**: Beautiful, consistent icon set
- **date-fns**: Modern date utility library

## Key Components

### Responsive Design
All components are fully responsive with mobile-first design:
- Collapsible sidebar on mobile
- Adaptive grid layouts
- Touch-friendly interactions
- Mobile-optimized tables and forms

### State Management
The app uses React Context API for global state:
- Brand management
- Inbox items with AI drafts
- Content calendar
- Metrics and analytics

### Mock Data
Currently uses mock data in `AppContext.jsx`. To integrate with real APIs:
1. Replace mock data with API calls
2. Add environment variables for API endpoints
3. Implement authentication
4. Connect to Make.com workflows

## Integration Points

### Make.com Automations
The frontend is designed to work with Make.com scenarios for:
- Pulling messages from social platforms
- Generating AI drafts via ChatGPT
- Scheduling posts to Publer/Buffer
- Generating monthly reports

### Notion Integration
Connect to Notion for:
- Content calendar sync
- Brand wiki data
- Response template library
- Approval workflows

### WhatsApp/Slack
Send notifications and approvals via:
- WhatsApp Business API
- Slack incoming webhooks

## Customization

### Colors
Edit brand colors in `tailwind.config.js`:
```js
theme: {
  extend: {
    colors: {
      primary: { /* your colors */ }
    }
  }
}
```

### Mock Data
Update brands, inbox items, and content in `src/context/AppContext.jsx`

### Add New Features
1. Create new page component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation item in `src/components/Layout.jsx`

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist folder to Netlify
```

### Other Platforms
Build the app with `npm run build` and deploy the `dist` folder to any static hosting service.

## Environment Variables

Create a `.env` file for configuration:
```env
VITE_API_URL=https://your-api.com
VITE_NOTION_KEY=your_notion_key
# Add other API keys as needed
```

Access in code:
```js
const apiUrl = import.meta.env.VITE_API_URL
```

## Next Steps

1. **Connect to Real Data**: Replace mock data with API calls
2. **Add Authentication**: Implement user login and permissions
3. **Integrate Make.com**: Connect automation workflows
4. **Set Up Analytics**: Add tracking for user behavior
5. **Configure Notifications**: Set up push notifications
6. **Add Tests**: Write unit and integration tests

## Support

For questions or issues, refer to:
- React docs: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- Vite: https://vitejs.dev

---

Built with ❤️ for Thyla Automations

