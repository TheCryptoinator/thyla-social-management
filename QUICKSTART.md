# Quick Start Guide

Get your Thyla Social Management Platform running in 5 minutes!

## Prerequisites

- Node.js 18+ installed ([Download](https://nodejs.org))
- A code editor (VS Code recommended)
- Terminal/Command line access

## Installation Steps

### 1. Install Dependencies

Open terminal in the project folder and run:

```bash
npm install
```

This will take 1-2 minutes to download all required packages.

### 2. Start the Development Server

```bash
npm run dev
```

The app will automatically open in your browser at `http://localhost:3000`

That's it! You're running the platform locally. 🎉

---

## First Look

### What You'll See

1. **Dashboard** - Overview of all your social media operations
2. **Sidebar Navigation** - Access to all features
3. **Sample Data** - Pre-loaded brands and content for testing

### Sample Brands

The app comes with 3 demo brands:
- **COMIT Capital** (Instagram, LinkedIn, Discord)
- **Brand 2** (Instagram, Facebook, Twitter)
- **Brand 3** (LinkedIn, Twitter)

---

## Quick Tour

### 📊 Dashboard

Shows at-a-glance metrics:
- Total messages pending
- Response times
- Scheduled posts
- Urgent items

**Try**: Click on an urgent item to see the full message and AI draft reply

### 📥 Inbox

Unified view of all social interactions:
- Filter by brand, platform, or status
- See AI-generated reply drafts
- Approve and send responses

**Try**: 
1. Click "Inbox" in sidebar
2. Select a message from the list
3. Review the AI draft reply
4. Click "Approve & Send"

### 📅 Calendar

Schedule content across platforms:
- View upcoming posts
- See platform-specific variations
- Approve scheduled content

**Try**:
1. Click "Calendar" in sidebar
2. Switch between "List" and "Calendar" views
3. Click on a post to see all platform variations

### 📈 Analytics

Performance metrics and insights:
- Engagement charts
- Reach analysis
- Top posts
- AI-generated monthly summary

**Try**: Click "Analytics" to see charts and the AI-generated insights at the bottom

### 🏢 Brands

Manage brand settings:
- Brand voice configuration
- Response templates
- SLA settings
- Connected platforms

**Try**: 
1. Click "Brands" in sidebar
2. Select "COMIT Capital"
3. Scroll through brand voice card and response library

---

## Next Steps

### Customize Your Setup

1. **Update Mock Data**
   - Open `src/context/AppContext.jsx`
   - Replace sample brands with your actual brands
   - Update inbox items and content calendar

2. **Change Colors**
   - Open `tailwind.config.js`
   - Modify the `primary` color palette
   - Colors update automatically

3. **Add Your Logo**
   - Open `src/components/Layout.jsx`
   - Replace "Thyla" text with your logo image

### Connect Real Data

To connect live data instead of mock data:

1. Set up backend API (see INTEGRATION.md)
2. Configure Make.com scenarios
3. Add API credentials to `.env` file
4. Update AppContext to fetch from API

**See**: `INTEGRATION.md` for detailed integration guide

---

## Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

---

## Troubleshooting

### Port Already in Use

If you see "Port 3000 is already in use":

```bash
# Kill process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# Or use a different port
npm run dev -- --port 3001
```

### Dependencies Not Installing

```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Page Not Loading

1. Check terminal for errors
2. Make sure you're on `http://localhost:3000`
3. Try refreshing the page (Cmd/Ctrl + Shift + R)
4. Check browser console for errors (F12)

---

## Resources

- **Full Setup Guide**: `SETUP.md`
- **Feature Documentation**: `FEATURES.md`
- **Integration Guide**: `INTEGRATION.md`
- **README**: `README.md`

---

## Support

Questions? Check these resources:
- React: https://react.dev
- Tailwind CSS: https://tailwindcss.com
- Vite: https://vitejs.dev

---

**You're all set!** 🚀

Explore the platform, test the features, and when you're ready, follow `INTEGRATION.md` to connect your real social accounts.

