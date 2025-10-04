# MEE6 API Proxy

A Node.js proxy server for MEE6 Discord bot leaderboard API with number formatting to avoid CORS issues.

## Features

- ✅ CORS-enabled proxy for MEE6 API
- ✅ Number formatting (K, M, B suffixes) matching Ruby's `number_to_human`
- ✅ Error handling and logging
- ✅ Health check endpoint
- ✅ Flexible guild ID support

## Setup

1. **Install dependencies:**
```bash
npm install
```

2. **Start the server:**
```bash
npm start
```

3. **For development (with auto-restart):**
```bash
npm run dev
```

## API Endpoints

### Get Leaderboard Data
```
GET /api/leaderboard?page=0&guild_id=801074661416763393
```

### Get Leaderboard Data (Alternative)
```
GET /api/leaderboard/801074661416763393?page=0
```

### Health Check
```
GET /health
```

## Example Usage

```javascript
// Fetch leaderboard data
fetch('http://localhost:3001/api/leaderboard?page=0&guild_id=801074661416763393')
  .then(response => response.json())
  .then(data => {
    console.log(data.players); // Numbers are formatted (e.g., "1.5K", "2.3M")
  });
```

## Number Formatting

The API formats numbers exactly like Ruby's `number_to_human`:
- 1,000 → "1K"
- 1,500 → "1.5K" 
- 1,000,000 → "1M"
- 1,000,000,000 → "1B"

## Environment Variables

- `PORT`: Server port (default: 3001)
- `NODE_ENV`: Environment (development/production)

## Deployment

This API can be deployed to:
- Vercel
- Netlify Functions
- Railway
- Render
- Heroku
- Any Node.js hosting platform
