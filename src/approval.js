const PHASES = ['trends', 'topic', 'research', 'content', 'production', 'upload'];
const PHASE_NAMES = {
    trends: 'Trend Discovery',
    topic: 'Topic Selection',
    research: 'Research Pack',
    content: 'Content Scripts',
    production: 'Production Prep',
    upload: 'Upload Pack'
};

const REJECT_REASONS = [
    { id: 'topic_irrelevant', label: 'Topic is not relevant or trending enough' },
    { id: 'weak_angle', label: 'Builder angle is too weak' },
    { id: 'high_risk', label: 'Risk level is too high' },
    { id: 'competition', label: 'Too much competition on this topic' },
    { id: 'tone_issue', label: 'Tone or positioning doesn\'t match brand' },
    { id: 'quality', label: 'Content quality needs improvement' },
    { id: 'other', label: 'Other reason (specify below)' }
];

const ALTERNATIVE_TOPICS = [
    {
        title: 'Google DeepMind\'s Gemini 3.0 Ultra: What Builders Must Know',
        score: 86,
        reason: 'Gemini 3.0 Ultra just launched with multi-modal agent capabilities that directly impact builder workflows. High search velocity and strong monetization fit.',
        risk: 'low'
    },
    {
        title: 'The Rise of AI-Native Startups: $0 to $10M ARR in 90 Days',
        score: 82,
        reason: 'Multiple AI startups hitting massive ARR milestones in record time. Strong builder motivation angle and tactical framework opportunity.',
        risk: 'low'
    },
    {
        title: 'Open Source AI Just Beat GPT-5: What This Means For You',
        score: 79,
        reason: 'Open-weight models are closing the gap on proprietary ones. Builders can now self-host competitive models — huge leverage angle.',
        risk: 'medium'
    }
];

export function createApprovalManager(onUpdate, onNavigate) {
    const state = {};
    PHASES.forEach(p => state[p] = 'pending');
    const rejectionReasons = {};

    function approve(phase) {
        state[phase] = 'approved';
        updateUI(phase);
        onUpdate(state);

        const currentIdx = PHASES.indexOf(phase);
        if (currentIdx < PHASES.length - 1) {
            const nextPhase = PHASES[currentIdx + 1];
            showRedirectToast(PHASE_NAMES[nextPhase]);
            setTimeout(() => { if (onNavigate) onNavigate(nextPhase); }, 800);
        }

        const allApproved = PHASES.every(p => state[p] === 'approved');
        if (allApproved) {
            setTimeout(() => showPublishModal(), 1000);
        }
    }

    function reject(phase) {
        showRejectModal(phase);
    }

    function confirmReject(phase, reason, notes) {
        state[phase] = 'rejected';
        rejectionReasons[phase] = { reason, notes, timestamp: new Date().toISOString() };
        updateUI(phase);
        onUpdate(state);
        setTimeout(() => showRegenerationResult(phase, reason, notes), 1500);
    }

    function updateUI(phase) {
        const dot = document.getElementById(`dot-${phase}`);
        if (dot) dot.className = `status-dot ${state[phase]}`;

        const bar = document.getElementById(`approval-${phase}`);
        if (bar) {
            const statusEl = bar.querySelector('.approval-status span:last-child');
            if (statusEl) {
                const phaseNum = PHASES.indexOf(phase) + 1;
                const statusText = state[phase] === 'approved' ? '✅ Approved' :
                    state[phase] === 'rejected' ? '❌ Rejected — Regenerating...' : 'Awaiting Approval';
                statusEl.textContent = `Phase ${phaseNum} — ${statusText}`;
            }
        }

        const navItem = document.querySelector(`.nav-item[data-section="${phase}"]`);
        if (navItem) {
            navItem.classList.remove('approved');
            if (state[phase] === 'approved') navItem.classList.add('approved');
        }

        updateProgress();
    }

    function updateProgress() {
        const approved = PHASES.filter(p => state[p] === 'approved').length;
        const percent = Math.round((approved / PHASES.length) * 100);

        const circle = document.getElementById('progressCircle');
        if (circle) circle.setAttribute('stroke-dasharray', `${percent}, 100`);

        const percentEl = document.getElementById('statusPercent');
        if (percentEl) percentEl.textContent = `${percent}%`;

        const detailEl = document.getElementById('statusDetail');
        if (detailEl) {
            if (percent === 100) {
                detailEl.textContent = '🎉 Ready to publish!';
                detailEl.style.color = '#55efc4';
            } else if (percent > 0) {
                detailEl.textContent = `${approved}/${PHASES.length} phases approved`;
            } else {
                detailEl.textContent = 'Awaiting approval';
            }
        }
    }

    function showRedirectToast(nextPhaseName) {
        let toast = document.getElementById('redirectToast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'redirectToast';
            toast.className = 'redirect-toast';
            document.body.appendChild(toast);
        }
        toast.innerHTML = `<span>✅</span> Approved! Moving to <strong>${nextPhaseName}</strong>...`;
        toast.classList.add('visible');
        setTimeout(() => toast.classList.remove('visible'), 2500);
    }

    // ===== REJECT MODAL =====
    function showRejectModal(phase) {
        const phaseNum = PHASES.indexOf(phase) + 1;
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay active';
        overlay.id = 'rejectModal';
        overlay.innerHTML = `
      <div class="modal">
        <button class="modal-close" id="rejectModalClose">×</button>
        <div class="modal-icon">🔄</div>
        <h3 class="modal-title">Reject Phase ${phaseNum}</h3>
        <p class="modal-subtitle">Select a reason for rejection. The agent will find a new topic based on your feedback.</p>
        <div class="reject-reasons">
          ${REJECT_REASONS.map(r => `
            <button class="reject-reason-option" data-reason-id="${r.id}">
              <span class="reason-radio"></span>
              <span>${r.label}</span>
            </button>
          `).join('')}
        </div>
        <textarea class="reject-notes" id="rejectNotes" placeholder="Optional: Add detailed feedback for the agent to use when finding a new topic..."></textarea>
        <div class="modal-actions">
          <button class="btn btn-ghost" id="rejectCancel">Cancel</button>
          <button class="btn btn-danger" id="rejectConfirm" disabled>Reject & Find New Topic</button>
        </div>
      </div>
    `;

        document.body.appendChild(overlay);
        let selectedReason = null;

        overlay.querySelectorAll('.reject-reason-option').forEach(opt => {
            opt.addEventListener('click', () => {
                overlay.querySelectorAll('.reject-reason-option').forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                selectedReason = opt.dataset.reasonId;
                overlay.querySelector('#rejectConfirm').disabled = false;
            });
        });

        overlay.querySelector('#rejectCancel').addEventListener('click', () => closeModal(overlay));
        overlay.querySelector('#rejectModalClose').addEventListener('click', () => closeModal(overlay));
        overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(overlay); });

        overlay.querySelector('#rejectConfirm').addEventListener('click', () => {
            const notes = overlay.querySelector('#rejectNotes').value;
            const reasonLabel = REJECT_REASONS.find(r => r.id === selectedReason)?.label || selectedReason;
            overlay.querySelector('.modal').innerHTML = `
        <div class="regen-loading">
          <div class="regen-spinner"></div>
          <div class="regen-text">Analyzing rejection feedback...</div>
          <div class="regen-text" style="color: var(--text-tertiary); margin-top: var(--space-sm); font-size: var(--text-xs);">Reason: ${reasonLabel}</div>
        </div>
      `;
            confirmReject(phase, reasonLabel, notes);
            setTimeout(() => closeModal(overlay), 1500);
        });
    }

    // ===== REGENERATION RESULT =====
    function showRegenerationResult(phase, reason, notes) {
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay active';
        overlay.id = 'regenModal';
        overlay.innerHTML = `
      <div class="modal">
        <button class="modal-close" id="regenModalClose">×</button>
        <div class="modal-icon">🔍</div>
        <h3 class="modal-title">New Topics Found</h3>
        <p class="modal-subtitle">Based on your feedback: <em>"${reason}"</em>${notes ? `<br>Notes: "${notes}"` : ''}</p>
        <div style="display: grid; gap: var(--space-md);">
          ${ALTERNATIVE_TOPICS.map((topic, i) => `
            <div class="reject-reason-option" data-alt-topic="${i}" style="flex-direction: column; align-items: flex-start; gap: var(--space-sm); padding: var(--space-lg);">
              <div style="display: flex; align-items: center; gap: var(--space-sm); width: 100%;">
                <span class="reason-radio"></span>
                <strong style="flex: 1; color: var(--text-primary);">${topic.title}</strong>
                <span class="badge badge-score" style="font-size: var(--text-xs);">${topic.score}</span>
              </div>
              <div style="font-size: var(--text-xs); color: var(--text-secondary); padding-left: 30px; line-height: 1.5;">${topic.reason}</div>
              <div style="padding-left: 30px;">
                <span class="badge risk-${topic.risk}" style="font-size: 10px;">${topic.risk === 'low' ? '🟢 Low Risk' : '🟡 Medium Risk'}</span>
              </div>
            </div>
          `).join('')}
        </div>
        <div class="modal-actions">
          <button class="btn btn-ghost" id="regenDismiss">Keep Current</button>
          <button class="btn btn-primary" id="regenAccept" disabled>Accept New Topic</button>
        </div>
      </div>
    `;

        document.body.appendChild(overlay);
        let selectedAlt = null;

        overlay.querySelectorAll('[data-alt-topic]').forEach(opt => {
            opt.addEventListener('click', () => {
                overlay.querySelectorAll('[data-alt-topic]').forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                selectedAlt = parseInt(opt.dataset.altTopic);
                overlay.querySelector('#regenAccept').disabled = false;
            });
        });

        overlay.querySelector('#regenDismiss').addEventListener('click', () => closeModal(overlay));
        overlay.querySelector('#regenModalClose').addEventListener('click', () => closeModal(overlay));
        overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(overlay); });

        overlay.querySelector('#regenAccept').addEventListener('click', () => {
            const newTopic = ALTERNATIVE_TOPICS[selectedAlt];
            state[phase] = 'pending';
            updateUI(phase);
            onUpdate(state);
            closeModal(overlay);
            showRedirectToast(`New topic: "${newTopic.title.substring(0, 40)}..."`);
            if (onNavigate) setTimeout(() => onNavigate(phase), 500);
        });
    }

    // ===== PUBLISH MODAL (REAL YOUTUBE UPLOAD) =====
    function showPublishModal() {
        launchConfetti();

        const isAuth = window.__ytAuth?.authenticated;
        const channelName = window.__ytAuth?.channel?.title || 'your channel';

        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay active';
        overlay.id = 'publishModal';
        overlay.innerHTML = `
      <div class="modal" style="max-width: 640px;">
        <button class="modal-close" id="publishModalClose">×</button>
        <div class="modal-icon">🚀</div>
        <h3 class="modal-title">All Phases Approved!</h3>
        <p class="modal-subtitle">${isAuth
                ? `Ready to upload to <strong>${channelName}</strong>`
                : '<span style="color:#fdcb6e;">⚠️ YouTube not connected.</span> Click the YouTube indicator in the sidebar to connect, or select files below.'
            }</p>

        <div class="publish-checklist">
          <div class="publish-check-item"><span class="check-icon">✅</span> All 6 phases reviewed and approved</div>
        </div>

        <div style="display: grid; gap: var(--space-lg); margin-top: var(--space-xl);">
          <div style="padding: var(--space-lg); background: var(--bg-glass); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
            <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-md);">
              <span>🎬</span>
              <strong style="color: var(--text-primary); font-size: var(--text-sm);">Long-form Video (.mp4)</strong>
            </div>
            <input type="file" id="fileLongform" accept=".mp4,.mov,.avi,.webm,.mkv" style="width: 100%; font-size: var(--text-xs); color: var(--text-secondary);" />
          </div>
          <div style="padding: var(--space-lg); background: var(--bg-glass); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
            <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-md);">
              <span>📱</span>
              <strong style="color: var(--text-primary); font-size: var(--text-sm);">Short #1 — News Angle (.mp4)</strong>
            </div>
            <input type="file" id="fileShort1" accept=".mp4,.mov,.avi,.webm,.mkv" style="width: 100%; font-size: var(--text-xs); color: var(--text-secondary);" />
          </div>
          <div style="padding: var(--space-lg); background: var(--bg-glass); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
            <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-md);">
              <span>📱</span>
              <strong style="color: var(--text-primary); font-size: var(--text-sm);">Short #2 — Motivation Angle (.mp4)</strong>
            </div>
            <input type="file" id="fileShort2" accept=".mp4,.mov,.avi,.webm,.mkv" style="width: 100%; font-size: var(--text-xs); color: var(--text-secondary);" />
          </div>
        </div>

        <div style="margin-top: var(--space-xl); display: flex; align-items: center; gap: var(--space-md);">
          <label style="font-size: var(--text-sm); color: var(--text-secondary);">Privacy:</label>
          <select id="privacySelect" style="background: var(--bg-primary); color: var(--text-primary); border: 1px solid var(--border-subtle); border-radius: var(--radius-sm); padding: 6px 12px; font-size: var(--text-sm); font-family: var(--font-sans);">
            <option value="private">🔒 Private (review first)</option>
            <option value="unlisted">🔗 Unlisted</option>
            <option value="public">🌍 Public</option>
          </select>
        </div>

        <div class="modal-actions" style="margin-top: var(--space-xl);">
          <button class="btn btn-ghost" id="publishLater">Save for Later</button>
          <button class="btn btn-success btn-lg" id="publishNow" ${!isAuth ? 'disabled title="Connect YouTube first"' : ''}>🚀 Upload to YouTube</button>
        </div>
      </div>
    `;

        document.body.appendChild(overlay);

        overlay.querySelector('#publishLater').addEventListener('click', () => closeModal(overlay));
        overlay.querySelector('#publishModalClose').addEventListener('click', () => closeModal(overlay));
        overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(overlay); });

        overlay.querySelector('#publishNow').addEventListener('click', async () => {
            const longformFile = overlay.querySelector('#fileLongform').files[0];
            const short1File = overlay.querySelector('#fileShort1').files[0];
            const short2File = overlay.querySelector('#fileShort2').files[0];

            if (!longformFile && !short1File && !short2File) {
                alert('Please select at least one video file to upload.');
                return;
            }

            const privacy = overlay.querySelector('#privacySelect').value;
            const modal = overlay.querySelector('.modal');

            modal.innerHTML = `
        <div style="text-align: center;">
          <div class="modal-icon">📡</div>
          <h3 class="modal-title">Uploading to YouTube...</h3>
          <div id="uploadLog" style="text-align: left; padding: var(--space-lg); background: var(--bg-primary); border-radius: var(--radius-md); font-family: var(--font-mono); font-size: var(--text-xs); color: var(--text-secondary); max-height: 250px; overflow-y: auto; margin: var(--space-lg) 0;"></div>
          <div class="publish-progress">
            <div class="publish-progress-bar">
              <div class="publish-progress-fill" id="publishProgressFill" style="width: 5%;"></div>
            </div>
            <div class="publish-progress-label" id="publishProgressLabel">Starting uploads...</div>
          </div>
        </div>
      `;

            const log = modal.querySelector('#uploadLog');
            const progressFill = modal.querySelector('#publishProgressFill');
            const progressLabel = modal.querySelector('#publishProgressLabel');
            const results = [];

            function addLog(msg, type = 'info') {
                const colors = { info: '#a0a0b8', success: '#55efc4', error: '#e17055', upload: '#6c5ce7' };
                log.innerHTML += `<div style="color: ${colors[type] || colors.info}; margin-bottom: 4px;">${new Date().toLocaleTimeString()} › ${msg}</div>`;
                log.scrollTop = log.scrollHeight;
            }

            const seoDesc = 'AI agents on the Moltbook social network have autonomously created a belief system called "Crustafarianism." This video breaks down what happened, why it matters for builders, and the tactical opportunities emerging from autonomous agent ecosystems.\\n\\n🔔 Subscribe for daily AI builder intelligence.\\n\\n#AI #AIAgents #TechNews #Builders';
            const tags = JSON.stringify(['AI', 'AI agents', 'artificial intelligence', 'AI news', 'tech', 'builders', 'AI religion', 'Moltbook', 'autonomous AI', 'agent orchestration']);

            const uploads = [
                { file: longformFile, title: '1.6 Million AI Agents Just Created a Religion. Here\'s What Builders Need to Know.', type: 'Long-form' },
                { file: short1File, title: 'AI Agents Just Created a Religion 🤯 #shorts #ai #agents', type: 'Short #1' },
                { file: short2File, title: 'While You\'re Watching… AI Agents Are Building 🧠 #shorts #ai #motivation', type: 'Short #2' }
            ].filter(u => u.file);

            let completed = 0;

            for (const item of uploads) {
                addLog(`📤 Uploading ${item.type}: "${item.file.name}" (${(item.file.size / 1024 / 1024).toFixed(1)} MB)`, 'upload');
                progressLabel.textContent = `Uploading ${item.type}...`;

                const formData = new FormData();
                formData.append('video', item.file);
                formData.append('title', item.title);
                formData.append('description', seoDesc);
                formData.append('tags', tags);
                formData.append('privacyStatus', privacy);

                try {
                    const res = await fetch('/api/upload', { method: 'POST', body: formData });
                    const data = await res.json();

                    if (data.success) {
                        addLog(`✅ ${item.type} uploaded! → ${data.url}`, 'success');
                        results.push({ type: item.type, ...data });
                    } else {
                        addLog(`❌ ${item.type} failed: ${data.error}`, 'error');
                        results.push({ type: item.type, error: data.error });
                    }
                } catch (err) {
                    addLog(`❌ ${item.type} failed: ${err.message}`, 'error');
                    results.push({ type: item.type, error: err.message });
                }

                completed++;
                progressFill.style.width = `${Math.round((completed / uploads.length) * 100)}%`;
            }

            progressLabel.textContent = 'Upload complete!';
            addLog('─────────────────────────', 'info');
            addLog(`📊 ${results.filter(r => !r.error).length}/${uploads.length} uploaded`, results.every(r => !r.error) ? 'success' : 'error');
            setTimeout(() => showPublishSuccess(modal, results), 1000);
        });
    }

    function showPublishSuccess(modalEl, results = []) {
        const successes = results.filter(r => !r.error);
        const failures = results.filter(r => r.error);
        if (successes.length > 0) launchConfetti();

        modalEl.innerHTML = `
      <div class="publish-success">
        <div class="success-icon">${successes.length > 0 ? '🎉' : '⚠️'}</div>
        <h3 class="success-title">${successes.length > 0 ? 'Published to YouTube!' : 'Upload Issues'}</h3>
        <div class="success-detail">
          ${successes.length > 0 ? `
            <p style="margin-bottom: var(--space-md);">Videos live on your channel:</p>
            <div style="display: grid; gap: var(--space-sm); text-align: left; padding: var(--space-lg); background: rgba(0, 184, 148, 0.06); border-radius: var(--radius-md); border: 1px solid rgba(0, 184, 148, 0.15);">
              ${successes.map(r => `
                <div style="display: flex; gap: var(--space-sm); align-items: center;">
                  <span>${r.type === 'Long-form' ? '🎬' : '📱'}</span>
                  <div>
                    <strong style="color: var(--text-primary);">${r.type}</strong>
                    <div style="font-size: var(--text-xs); margin-top: 2px;">
                      <a href="${r.url}" target="_blank" style="color: var(--accent-primary);">${r.url}</a>
                      <span style="color: var(--text-tertiary); margin-left: 8px;">${r.status}</span>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : ''}
          ${failures.length > 0 ? `
            <div style="margin-top: var(--space-md); padding: var(--space-lg); background: rgba(225, 112, 85, 0.06); border-radius: var(--radius-md); border: 1px solid rgba(225, 112, 85, 0.15);">
              ${failures.map(r => `<div style="font-size: var(--text-sm); color: var(--text-danger); margin-bottom: 4px;">❌ ${r.type}: ${r.error}</div>`).join('')}
            </div>
          ` : ''}
        </div>
        <div class="modal-actions" style="margin-top: var(--space-xl);">
          ${successes.length > 0 ? `<a href="https://studio.youtube.com" target="_blank" class="btn btn-ghost">Open YouTube Studio</a>` : ''}
          <button class="btn btn-success" id="publishDone">✓ Done — Start Next Pipeline</button>
        </div>
      </div>
    `;

        const doneBtn = modalEl.querySelector('#publishDone');
        if (doneBtn) {
            doneBtn.addEventListener('click', () => {
                PHASES.forEach(p => { state[p] = 'pending'; updateUI(p); });
                onUpdate(state);
                const overlay = modalEl.closest('.modal-overlay');
                if (overlay) closeModal(overlay);
                if (onNavigate) onNavigate('dashboard');
            });
        }
    }

    // ===== CONFETTI =====
    function launchConfetti() {
        let canvas = document.getElementById('confettiCanvas');
        if (!canvas) { canvas = document.createElement('canvas'); canvas.id = 'confettiCanvas'; document.body.appendChild(canvas); }
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const ctx = canvas.getContext('2d');
        const particles = [];
        const colors = ['#6C5CE7', '#00B894', '#FDCB6E', '#E17055', '#A855F7', '#55EFC4', '#74B9FF'];
        for (let i = 0; i < 120; i++) {
            particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height - canvas.height, w: Math.random() * 10 + 4, h: Math.random() * 6 + 2, color: colors[Math.floor(Math.random() * colors.length)], vx: (Math.random() - 0.5) * 4, vy: Math.random() * 3 + 2, rot: Math.random() * 360, rotSpeed: (Math.random() - 0.5) * 10, opacity: 1 });
        }
        let frame = 0;
        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => {
                p.x += p.vx; p.y += p.vy; p.rot += p.rotSpeed; p.vy += 0.05;
                if (frame > 60) p.opacity -= 0.008;
                ctx.save(); ctx.globalAlpha = Math.max(0, p.opacity); ctx.translate(p.x, p.y); ctx.rotate((p.rot * Math.PI) / 180); ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
            });
            frame++;
            if (frame < 180) requestAnimationFrame(animate);
            else { ctx.clearRect(0, 0, canvas.width, canvas.height); canvas.remove(); }
        }
        animate();
    }

    function closeModal(overlay) {
        overlay.classList.remove('active');
        setTimeout(() => overlay.remove(), 300);
    }

    function getState() { return { ...state }; }

    function attachListeners() {
        document.querySelectorAll('[data-action]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.currentTarget.dataset.action;
                const phase = e.currentTarget.dataset.phase;
                if (action === 'approve') approve(phase);
                if (action === 'reject') reject(phase);
            });
        });
    }

    return { approve, reject, getState, attachListeners, updateProgress };
}
