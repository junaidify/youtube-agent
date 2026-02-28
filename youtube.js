import { google } from 'googleapis';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TOKENS_PATH = path.join(__dirname, 'tokens.json');

// Create OAuth2 client
export function createOAuth2Client() {
    return new google.auth.OAuth2(
        process.env.GOOGLE_CLIENT_ID,
        process.env.GOOGLE_CLIENT_SECRET,
        process.env.REDIRECT_URI
    );
}

// Generate auth URL
export function getAuthUrl(oauth2Client) {
    return oauth2Client.generateAuthUrl({
        access_type: 'offline',
        prompt: 'consent',
        scope: [
            'https://www.googleapis.com/auth/youtube.upload',
            'https://www.googleapis.com/auth/youtube',
            'https://www.googleapis.com/auth/youtube.readonly'
        ]
    });
}

// Exchange code for tokens
export async function authenticate(oauth2Client, code) {
    const { tokens } = await oauth2Client.getToken(code);
    oauth2Client.setCredentials(tokens);

    // Save tokens to file for persistence
    fs.writeFileSync(TOKENS_PATH, JSON.stringify(tokens, null, 2));
    console.log('✅ Tokens saved to tokens.json');

    return tokens;
}

// Load saved tokens
export function loadSavedTokens(oauth2Client) {
    try {
        if (fs.existsSync(TOKENS_PATH)) {
            const tokens = JSON.parse(fs.readFileSync(TOKENS_PATH, 'utf-8'));
            oauth2Client.setCredentials(tokens);
            console.log('✅ Loaded saved tokens');
            return true;
        }
    } catch (err) {
        console.log('⚠️ No saved tokens found');
    }
    return false;
}

// Get authenticated channel info
export async function getChannelInfo(oauth2Client) {
    const youtube = google.youtube({ version: 'v3', auth: oauth2Client });
    const res = await youtube.channels.list({
        part: 'snippet,statistics',
        mine: true
    });
    if (res.data.items && res.data.items.length > 0) {
        const channel = res.data.items[0];
        return {
            id: channel.id,
            title: channel.snippet.title,
            thumbnail: channel.snippet.thumbnails?.default?.url,
            subscribers: channel.statistics.subscriberCount,
            videoCount: channel.statistics.videoCount
        };
    }
    return null;
}

// Upload video to YouTube
export async function uploadVideo(oauth2Client, filePath, metadata, onProgress) {
    const youtube = google.youtube({ version: 'v3', auth: oauth2Client });

    const fileSize = fs.statSync(filePath).size;

    const res = await youtube.videos.insert({
        part: 'snippet,status',
        requestBody: {
            snippet: {
                title: metadata.title,
                description: metadata.description,
                tags: metadata.tags || [],
                categoryId: metadata.categoryId || '28', // 28 = Science & Technology
                defaultLanguage: 'en'
            },
            status: {
                privacyStatus: metadata.privacyStatus || 'private', // Default to private for safety
                selfDeclaredMadeForKids: false
            }
        },
        media: {
            body: fs.createReadStream(filePath)
        }
    }, {
        onUploadProgress: (evt) => {
            const progress = Math.round((evt.bytesRead / fileSize) * 100);
            if (onProgress) onProgress(progress);
        }
    });

    return {
        videoId: res.data.id,
        title: res.data.snippet.title,
        url: `https://www.youtube.com/watch?v=${res.data.id}`,
        studioUrl: `https://studio.youtube.com/video/${res.data.id}/edit`,
        status: res.data.status.privacyStatus
    };
}

// Set custom thumbnail
export async function setThumbnail(oauth2Client, videoId, imagePath) {
    const youtube = google.youtube({ version: 'v3', auth: oauth2Client });

    const res = await youtube.thumbnails.set({
        videoId: videoId,
        media: {
            mimeType: 'image/png',
            body: fs.createReadStream(imagePath)
        }
    });

    return res.data;
}

// Search trending AI videos on YouTube
export async function searchTrendingAI(oauth2Client) {
    const youtube = google.youtube({ version: 'v3', auth: oauth2Client });

    const queries = [
        'AI news today',
        'AI agents 2026',
        'artificial intelligence breakthrough',
        'AI tools for developers',
        'AI startups'
    ];

    const results = [];

    for (const query of queries) {
        const res = await youtube.search.list({
            part: 'snippet',
            q: query,
            type: 'video',
            order: 'viewCount',
            publishedAfter: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // Last 7 days
            maxResults: 5,
            relevanceLanguage: 'en'
        });

        if (res.data.items) {
            for (const item of res.data.items) {
                results.push({
                    videoId: item.id.videoId,
                    title: item.snippet.title,
                    channel: item.snippet.channelTitle,
                    publishedAt: item.snippet.publishedAt,
                    thumbnail: item.snippet.thumbnails?.high?.url,
                    description: item.snippet.description,
                    query: query
                });
            }
        }
    }

    // Get video statistics for each result
    const videoIds = results.map(r => r.videoId).join(',');
    if (videoIds) {
        const statsRes = await youtube.videos.list({
            part: 'statistics,contentDetails',
            id: videoIds
        });

        if (statsRes.data.items) {
            statsRes.data.items.forEach(video => {
                const result = results.find(r => r.videoId === video.id);
                if (result) {
                    result.views = parseInt(video.statistics.viewCount) || 0;
                    result.likes = parseInt(video.statistics.likeCount) || 0;
                    result.comments = parseInt(video.statistics.commentCount) || 0;
                    result.duration = video.contentDetails.duration;
                }
            });
        }
    }

    // Sort by views
    results.sort((a, b) => (b.views || 0) - (a.views || 0));

    // Deduplicate by title similarity
    const unique = [];
    const seen = new Set();
    for (const r of results) {
        const key = r.title.toLowerCase().substring(0, 30);
        if (!seen.has(key)) {
            seen.add(key);
            unique.push(r);
        }
    }

    return unique.slice(0, 20);
}

// Calculate trend score for a topic
export function calculateTrendScore(videoData) {
    const maxViews = Math.max(...videoData.map(v => v.views || 0), 1);
    const avgViews = videoData.reduce((sum, v) => sum + (v.views || 0), 0) / videoData.length;
    const avgLikes = videoData.reduce((sum, v) => sum + (v.likes || 0), 0) / videoData.length;
    const avgComments = videoData.reduce((sum, v) => sum + (v.comments || 0), 0) / videoData.length;

    const viewVelocity = Math.min((avgViews / maxViews) * 100, 100);
    const engagementRate = avgViews > 0 ? Math.min(((avgLikes + avgComments) / avgViews) * 1000, 100) : 0;
    const searchGrowth = Math.min(videoData.length * 15, 100); // Proxy: more results = more growth
    const monetizationFit = 75; // AI/Tech is generally high
    const curiosityFactor = Math.min(avgComments * 2, 100); // Comments indicate curiosity

    return Math.round(
        (0.35 * viewVelocity) +
        (0.25 * engagementRate) +
        (0.20 * searchGrowth) +
        (0.10 * monetizationFit) +
        (0.10 * curiosityFactor)
    );
}
