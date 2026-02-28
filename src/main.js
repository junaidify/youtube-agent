import './styles/global.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/charts.css';
import './styles/modals.css';

import { renderDashboard, renderDashboardPhases } from './sections/dashboard.js';
import { renderTrends } from './sections/trends.js';
import { renderTopic } from './sections/topic.js';
import { renderResearch } from './sections/research.js';
import { renderContent } from './sections/content.js';
import { renderProduction } from './sections/production.js';
import { renderUpload } from './sections/upload.js';
import { initNavigation } from './navigation.js';
import { createApprovalManager } from './approval.js';
import { initCharts } from './charts.js';
import { csvData } from './data/trends.js';
import { srtContent } from './data/production.js';
import { uploadMetadata } from './data/content.js';

// Mount all sections
const mainContent = document.getElementById('mainContent');
mainContent.innerHTML = [
    renderDashboard(),
    renderTrends(),
    renderTopic(),
    renderResearch(),
    renderContent(),
    renderProduction(),
    renderUpload()
].join('');

// Init navigation first (approval needs it)
let nav;

// Init approval manager with navigation callback
const approval = createApprovalManager(
    (state) => { renderDashboardPhases(state); },
    (sectionId) => { if (nav) nav.switchSection(sectionId); }
);

// Init navigation
nav = initNavigation((sectionId) => {
    // Re-init charts when trends section becomes visible
    if (sectionId === 'trends') {
        initCharts();
    }
});

// Render initial dashboard phases
renderDashboardPhases(approval.getState());

// Attach approval listeners
approval.attachListeners();
approval.updateProgress();

// Init tabs system
initTabs();

// Init interactive features
initInteractiveFeatures();

// Init YouTube auth
initYouTubeAuth();

// YouTube Auth Manager
async function initYouTubeAuth() {
    const dot = document.getElementById('ytAuthDot');
    const label = document.getElementById('ytAuthLabel');
    const detail = document.getElementById('ytAuthDetail');
    const statusEl = document.getElementById('ytAuthStatus');

    async function checkStatus() {
        try {
            const res = await fetch('/auth/status');
            const data = await res.json();

            if (data.authenticated && data.channel) {
                dot.style.background = '#00b894';
                label.textContent = data.channel.title;
                detail.textContent = `${data.channel.subscribers} subs · ${data.channel.videoCount} videos`;
                window.__ytAuth = { authenticated: true, channel: data.channel };
            } else {
                dot.style.background = '#e17055';
                label.textContent = 'YouTube Not Connected';
                detail.textContent = 'Click to connect';
                window.__ytAuth = { authenticated: false };
            }
        } catch (err) {
            dot.style.background = '#fdcb6e';
            label.textContent = 'Server Not Running';
            detail.textContent = 'Start backend: npm run server';
            window.__ytAuth = { authenticated: false, serverDown: true };
        }
    }

    // Check on load
    await checkStatus();

    // Recheck every 5 seconds (for when user completes OAuth in popup)
    setInterval(checkStatus, 5000);

    // Click to connect/disconnect
    statusEl.addEventListener('click', () => {
        if (window.__ytAuth?.authenticated) {
            if (confirm('Disconnect YouTube account?')) {
                fetch('/auth/logout', { method: 'POST' }).then(() => checkStatus());
            }
        } else {
            window.open('/auth/login', 'youtube-auth', 'width=600,height=700,left=300,top=100');
        }
    });
}

function initTabs() {
    document.querySelectorAll('.tabs').forEach(tabsContainer => {
        const tabs = tabsContainer.querySelectorAll('.tab');
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const tabId = tab.dataset.tab;
                const section = tabsContainer.closest('.section');

                // Update tab buttons
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                // Update tab content
                section.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
                const content = section.querySelector(`#tab-${tabId}`);
                if (content) content.classList.add('active');
            });
        });
    });
}

function initInteractiveFeatures() {
    // CSV Download
    const csvBtn = document.getElementById('downloadCsv');
    if (csvBtn) {
        csvBtn.addEventListener('click', () => {
            downloadFile('trend_data.csv', csvData, 'text/csv');
        });
    }

    // SRT Download
    const srtBtn = document.getElementById('downloadSrt');
    if (srtBtn) {
        srtBtn.addEventListener('click', () => {
            const srtText = srtContent.map(e => `${e.id}\n${e.start} --> ${e.end}\n${e.text}\n`).join('\n');
            downloadFile('subtitles.srt', srtText, 'application/x-subrip');
        });
    }

    // Copy SEO Description
    const seoBtn = document.getElementById('copySeoDesc');
    if (seoBtn) {
        seoBtn.addEventListener('click', () => {
            copyToClipboard(uploadMetadata.seoDescription, seoBtn);
        });
    }

    // Copy Pinned Comment
    const pinnedBtn = document.getElementById('copyPinnedComment');
    if (pinnedBtn) {
        pinnedBtn.addEventListener('click', () => {
            copyToClipboard(uploadMetadata.pinnedComment, pinnedBtn);
        });
    }

    // Title selection
    document.querySelectorAll('.title-option').forEach(opt => {
        opt.addEventListener('click', () => {
            document.querySelectorAll('.title-option').forEach(o => o.classList.remove('selected'));
            opt.classList.add('selected');
        });
    });
}

function downloadFile(filename, content, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

function copyToClipboard(text, btn) {
    navigator.clipboard.writeText(text).then(() => {
        const original = btn.textContent;
        btn.textContent = '✓ Copied!';
        setTimeout(() => { btn.textContent = original; }, 2000);
    });
}
