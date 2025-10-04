const express = require('express');
const cors = require('cors');
const fetch = require('node-fetch');
const app = express();
const PORT = process.env.PORT || 3001;

// Enable CORS for all routes
app.use(cors());
app.use(express.json());

// Number formatting function that matches Ruby's number_to_human
function formatNumber(n) {
    if (n === null || n === undefined || isNaN(n)) {
        return '0';
    }
    
    const num = parseInt(n);
    
    if (num >= 1000000000) {
        return (num / 1000000000).toFixed(2).replace(/\.?0+$/, '') + 'B';
    } else if (num >= 1000000) {
        return (num / 1000000).toFixed(2).replace(/\.?0+$/, '') + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(2).replace(/\.?0+$/, '') + 'K';
    } else {
        return num.toString();
    }
}

// Main leaderboard endpoint
app.get('/api/leaderboard', async (req, res) => {
    try {
        const page = req.query.page || 0;
        const guildId = req.query.guild_id || '801074661416763393';
        
        const mee6Url = `https://mee6.xyz/api/plugins/levels/leaderboard/${guildId}?page=${page}`;
        
        console.log(`Fetching data from: ${mee6Url}`);
        
        const response = await fetch(mee6Url);
        
        if (!response.ok) {
            throw new Error(`MEE6 API responded with status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Format numbers for each player (matching Ruby code behavior)
        if (data.players && Array.isArray(data.players)) {
            data.players.forEach(player => {
                if (player.xp !== undefined) {
                    player.xp = formatNumber(player.xp);
                }
                if (player.message_count !== undefined) {
                    player.message_count = formatNumber(player.message_count);
                }
            });
        }
        
        res.json(data);
        
    } catch (error) {
        console.error('Proxy error:', error);
        res.status(500).json({ 
            error: 'Failed to fetch data from MEE6 API',
            details: error.message 
        });
    }
});

// Alternative endpoint with guild ID in path
app.get('/api/leaderboard/:guildId', async (req, res) => {
    try {
        const { guildId } = req.params;
        const page = req.query.page || 0;
        
        const mee6Url = `https://mee6.xyz/api/plugins/levels/leaderboard/${guildId}?page=${page}`;
        
        console.log(`Fetching data from: ${mee6Url}`);
        
        const response = await fetch(mee6Url);
        
        if (!response.ok) {
            throw new Error(`MEE6 API responded with status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Format numbers for each player (matching Ruby code behavior)
        if (data.players && Array.isArray(data.players)) {
            data.players.forEach(player => {
                if (player.xp !== undefined) {
                    player.xp = formatNumber(player.xp);
                }
                if (player.message_count !== undefined) {
                    player.message_count = formatNumber(player.message_count);
                }
            });
        }
        
        res.json(data);
        
    } catch (error) {
        console.error('Proxy error:', error);
        res.status(500).json({ 
            error: 'Failed to fetch data from MEE6 API',
            details: error.message 
        });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        service: 'MEE6 API Proxy'
    });
});

// Root endpoint with usage info
app.get('/', (req, res) => {
    res.json({
        service: 'MEE6 API Proxy',
        version: '1.0.0',
        endpoints: {
            '/api/leaderboard': 'GET - Get leaderboard data (use ?page=0&guild_id=YOUR_GUILD_ID)',
            '/api/leaderboard/:guildId': 'GET - Get leaderboard data for specific guild',
            '/health': 'GET - Health check'
        },
        example: '/api/leaderboard?page=0&guild_id=801074661416763393'
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({ 
        error: 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({ 
        error: 'Endpoint not found',
        available_endpoints: ['/api/leaderboard', '/api/leaderboard/:guildId', '/health']
    });
});

app.listen(PORT, () => {
    console.log(`MEE6 API Proxy server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/health`);
    console.log(`API endpoint: http://localhost:${PORT}/api/leaderboard`);
});
