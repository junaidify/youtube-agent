import { sceneBreakdown, visualPrompts, brollSuggestions, srtContent, voiceoverGuide } from '../data/production.js';

export function renderProduction() {
    return `
    <section id="production" class="section">
      <div class="section-header">
        <span class="section-phase-badge">🎥 Phase 5</span>
        <h2>Video Production Prep</h2>
        <p>Scene breakdown, visual prompts, B-roll, subtitles, and voiceover guidance</p>
      </div>

      <!-- Tabs -->
      <div class="tabs">
        <button class="tab active" data-tab="scenes">🎬 Scenes</button>
        <button class="tab" data-tab="visuals">🎨 Visual Prompts</button>
        <button class="tab" data-tab="broll">📹 B-Roll</button>
        <button class="tab" data-tab="srt">💬 Subtitles</button>
        <button class="tab" data-tab="voiceover">🎙️ Voiceover</button>
      </div>

      <!-- Scene Breakdown -->
      <div class="tab-content active" id="tab-scenes">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Scene-by-Scene Breakdown</h3>
            <span class="badge badge-info">${sceneBreakdown.length} scenes</span>
          </div>
          <div style="overflow-x: auto;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Time</th>
                  <th>Title</th>
                  <th>Visual</th>
                  <th>Audio</th>
                  <th>Text Overlay</th>
                </tr>
              </thead>
              <tbody>
                ${sceneBreakdown.map(s => `
                  <tr>
                    <td style="font-weight: 700; color: var(--accent-primary);">${s.scene}</td>
                    <td style="white-space: nowrap; font-family: var(--font-mono); font-size: var(--text-xs);">${s.time}</td>
                    <td style="font-weight: 600; color: var(--text-primary);">${s.title}</td>
                    <td>${s.visual}</td>
                    <td>${s.audio}</td>
                    <td style="color: var(--text-accent); font-style: italic;">${s.textOverlay}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Visual Generation Prompts -->
      <div class="tab-content" id="tab-visuals">
        <div class="card-grid" style="grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));">
          ${visualPrompts.map(p => `
            <div class="prompt-card">
              <div class="prompt-label">Prompt ${p.id} — ${p.title}</div>
              <div class="prompt-text">"${p.prompt}"</div>
              <button class="btn btn-ghost btn-sm" style="margin-top: var(--space-md);" onclick="navigator.clipboard.writeText('${p.prompt.replace(/'/g, "\\'")}')">📋 Copy Prompt</button>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- B-Roll Suggestions -->
      <div class="tab-content" id="tab-broll">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">B-Roll Suggestions</h3>
          </div>
          <div style="overflow-x: auto;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Description</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                ${brollSuggestions.map(b => `
                  <tr>
                    <td style="font-family: var(--font-mono); font-size: var(--text-xs); white-space: nowrap;">${b.timestamp}</td>
                    <td>${b.description}</td>
                    <td><span class="badge badge-info">${b.source}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- SRT Subtitles -->
      <div class="tab-content" id="tab-srt">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Subtitle File (.srt)</h3>
            <button class="btn btn-ghost btn-sm" id="downloadSrt">📥 Download .srt</button>
          </div>
          <div class="srt-viewer">
            ${srtContent.map(entry => `
              <div class="srt-entry">
                <div class="srt-number">${entry.id}</div>
                <div class="srt-time">${entry.start} --> ${entry.end}</div>
                <div class="srt-text">${entry.text}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Voiceover Guide -->
      <div class="tab-content" id="tab-voiceover">
        <div class="card" style="margin-bottom: var(--space-xl);">
          <div class="card-header">
            <h3 class="card-title">Overall Tone</h3>
          </div>
          <div style="font-size: var(--text-base); color: var(--text-primary); font-weight: 600; font-style: italic; padding: var(--space-lg); background: rgba(108, 92, 231, 0.06); border-radius: var(--radius-md); border-left: 3px solid var(--accent-primary);">
            "${voiceoverGuide.overall}"
          </div>
        </div>

        <div style="display: grid; gap: var(--space-md);">
          ${voiceoverGuide.sections.map(s => `
            <div class="card">
              <div style="font-weight: 700; color: var(--text-primary); font-size: var(--text-sm); margin-bottom: var(--space-md);">🎙️ ${s.section}</div>
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--space-md);">
                <div>
                  <div style="font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-tertiary); margin-bottom: 4px;">Tone</div>
                  <div style="font-size: var(--text-sm); color: var(--text-secondary);">${s.tone}</div>
                </div>
                <div>
                  <div style="font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-tertiary); margin-bottom: 4px;">Pace</div>
                  <div style="font-size: var(--text-sm); color: var(--text-secondary);">${s.pace}</div>
                </div>
                <div>
                  <div style="font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.08em; color: var(--text-tertiary); margin-bottom: 4px;">Key Emphasis</div>
                  <div style="font-size: var(--text-sm); color: var(--text-accent); font-style: italic;">${s.emphasis}</div>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Approval Bar -->
      <div class="approval-bar" id="approval-production">
        <div class="approval-status">
          <span class="status-dot pending" id="dot-production"></span>
          <span>Phase 5 — Awaiting Approval</span>
        </div>
        <div class="approval-actions">
          <button class="btn btn-danger btn-sm" data-action="reject" data-phase="production">✕ Reject</button>
          <button class="btn btn-success btn-sm" data-action="approve" data-phase="production">✓ Approve</button>
        </div>
      </div>
    </section>
  `;
}
