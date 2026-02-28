import express from 'express';
import multer from 'multer';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import {
    createOAuth2Client,
    getAuthUrl,
    authenticate,
    loadSavedTokens,
    getChannelInfo,
    uploadVideo,
    setThumbnail,
    searchTrendingAI,
    calculateTrendScore
} from './youtube.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// File upload config
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, uploadsDir),
    filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 * 1024 }, // 5GB max
    fileFilter: (req, file, cb) => {
        const allowed = ['.mp4', '.mov', '.avi', '.wmv', '.mkv', '.webm'];
        const ext = path.extname(file.originalname).toLowerCase();
        if (allowed.includes(ext)) {
            cb(null, true);
        } else {
            cb(new Error(`File type ${ext} not supported. Use: ${allowed.join(', ')}`));
        }
    }
});

// OAuth2 client (singleton)
const oauth2Client = createOAuth2Client();

// Try loading saved tokens on startup
const hasTokens = loadSavedTokens(oauth2Client);
if (hasTokens) {
    console.log('🔑 Authenticated with saved tokens');
}

// ============================================
// AUTH ROUTES
// ============================================

// Start OAuth flow
app.get('/auth/login', (req, res) => {
    const url = getAuthUrl(oauth2Client);
    res.redirect(url);
});

// OAuth callback
app.get('/auth/callback', async (req, res) => {
    const { code } = req.query;
    if (!code) {
        return res.status(400).send('Missing authorization code');
    }

    try {
        await authenticate(oauth2Client, code);
        // Redirect to frontend with success
        res.send(`
      <html>
        <head><title>Authentication Successful</title></head>
        <body style="background:#0a0a0f;color:#f0f0f5;font-family:Inter,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;">
          <div style="text-align:center;">
            <div style="font-size:4rem;margin-bottom:1rem;">✅</div>
            <h1 style="margin-bottom:0.5rem;">YouTube Connected!</h1>
            <p style="color:#a0a0b8;margin-bottom:2rem;">Your account has been authenticated successfully.</p>
            <p style="color:#a0a0b8;">You can close this tab and return to TrendAgent.</p>
            <script>setTimeout(() => window.close(), 3000);</script>
          </div>
        </body>
      </html>
    `);
    } catch (err) {
        console.error('Auth error:', err.message);
        res.status(500).send(`Authentication failed: ${err.message}`);
    }
});

// Check auth status
app.get('/auth/status', async (req, res) => {
    try {
        const creds = oauth2Client.credentials;
        if (!creds || !creds.access_token) {
            return res.json({ authenticated: false });
        }

        // Try to get channel info to verify token is valid
        const channel = await getChannelInfo(oauth2Client);
        if (channel) {
            return res.json({
                authenticated: true,
                channel
            });
        }

        return res.json({ authenticated: false });
    } catch (err) {
        // Token might be expired
        console.log('Auth check failed:', err.message);
        return res.json({ authenticated: false, error: err.message });
    }
});

// Logout
app.post('/auth/logout', (req, res) => {
    oauth2Client.revokeCredentials();
    const tokensPath = path.join(__dirname, 'tokens.json');
    if (fs.existsSync(tokensPath)) fs.unlinkSync(tokensPath);
    res.json({ success: true });
});

// ============================================
// UPLOAD ROUTES
// ============================================

// Upload video to YouTube
app.post('/api/upload', upload.fields([
    { name: 'video', maxCount: 1 },
    { name: 'thumbnail', maxCount: 1 }
]), async (req, res) => {
    try {
        const creds = oauth2Client.credentials;
        if (!creds || !creds.access_token) {
            return res.status(401).json({ error: 'Not authenticated. Please connect YouTube first.' });
        }

        const videoFile = req.files?.video?.[0];
        if (!videoFile) {
            return res.status(400).json({ error: 'No video file provided' });
        }

        const metadata = {
            title: req.body.title || 'Untitled Video',
            description: req.body.description || '',
            tags: req.body.tags ? JSON.parse(req.body.tags) : [],
            categoryId: req.body.categoryId || '28',
            privacyStatus: req.body.privacyStatus || 'private'
        };

        console.log(`📤 Uploading: "${metadata.title}" (${(videoFile.size / 1024 / 1024).toFixed(1)}MB)`);

        // Upload video
        const result = await uploadVideo(oauth2Client, videoFile.path, metadata, (progress) => {
            console.log(`   Upload progress: ${progress}%`);
        });

        console.log(`✅ Uploaded: ${result.url}`);

        // Upload thumbnail if provided
        const thumbnailFile = req.files?.thumbnail?.[0];
        if (thumbnailFile) {
            try {
                await setThumbnail(oauth2Client, result.videoId, thumbnailFile.path);
                console.log('✅ Thumbnail set');
                result.thumbnailSet = true;
            } catch (thumbErr) {
                console.log('⚠️ Thumbnail upload failed (channel may not be verified):', thumbErr.message);
                result.thumbnailError = thumbErr.message;
            }
        }

        // Cleanup uploaded files
        try {
            fs.unlinkSync(videoFile.path);
            if (thumbnailFile) fs.unlinkSync(thumbnailFile.path);
        } catch (e) { /* ignore cleanup errors */ }

        res.json({ success: true, ...result });

    } catch (err) {
        console.error('Upload error:', err.message);
        res.status(500).json({ error: err.message });
    }
});

// ============================================
// TRENDS ROUTES
// ============================================

// Get real trending AI topics
app.get('/api/trends', async (req, res) => {
    try {
        const creds = oauth2Client.credentials;
        if (!creds || !creds.access_token) {
            return res.status(401).json({ error: 'Not authenticated' });
        }

        console.log('🔍 Fetching real AI trends from YouTube...');
        const videos = await searchTrendingAI(oauth2Client);

        // Group by query/topic and calculate scores
        const topicGroups = {};
        videos.forEach(v => {
            const topic = v.query;
            if (!topicGroups[topic]) topicGroups[topic] = [];
            topicGroups[topic].push(v);
        });

        const trends = Object.entries(topicGroups).map(([topic, videos]) => ({
            topic,
            score: calculateTrendScore(videos),
            videoCount: videos.length,
            totalViews: videos.reduce((sum, v) => sum + (v.views || 0), 0),
            topVideos: videos.slice(0, 3).map(v => ({
                title: v.title,
                channel: v.channel,
                views: v.views,
                thumbnail: v.thumbnail,
                url: `https://www.youtube.com/watch?v=${v.videoId}`
            }))
        }));

        // Sort by score
        trends.sort((a, b) => b.score - a.score);

        res.json({ trends, totalVideosAnalyzed: videos.length });

    } catch (err) {
        console.error('Trends error:', err.message);
        res.status(500).json({ error: err.message });
    }
});

// ============================================
// STARTUP
// ============================================

app.listen(PORT, () => {
    console.log('');
    console.log('═══════════════════════════════════════════');
    console.log('  🎬 TrendAgent Backend Server');
    console.log('═══════════════════════════════════════════');
    console.log(`  API:      http://localhost:${PORT}`);
    console.log(`  Frontend: http://localhost:3000`);
    console.log(`  Auth:     http://localhost:${PORT}/auth/login`);
    console.log(`  Status:   ${hasTokens ? '🟢 Authenticated' : '🔴 Not authenticated'}`);
    console.log('═══════════════════════════════════════════');
    console.log('');
});
