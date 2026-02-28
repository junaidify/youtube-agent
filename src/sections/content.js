import { longFormScript, shortsScripts } from '../data/content.js';

export function renderContent() {
    return `
    <section id="content" class="section">
      <div class="section-header">
        <span class="section-phase-badge">🎬 Phase 4</span>
        <h2>Content Generation</h2>
        <p>Long-form script and shorts scripts with tone, direction, and structure</p>
      </div>

      <!-- Tabs -->
      <div class="tabs">
        <button class="tab active" data-tab="longform">🎬 Long-form (${longFormScript.duration})</button>
        <button class="tab" data-tab="short1">📱 Short #1 — News</button>
        <button class="tab" data-tab="short2">📱 Short #2 — Motivation</button>
      </div>

      <!-- Long-form Script -->
      <div class="tab-content active" id="tab-longform">
        <div class="card" style="margin-bottom: var(--space-xl);">
          <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-lg);">
            <span style="font-size: 1.5rem;">🎬</span>
            <div>
              <div style="font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-tertiary); font-weight: 600;">Long-form Script</div>
              <h3 style="font-size: var(--text-lg);">${longFormScript.title}</h3>
            </div>
          </div>
          <div style="display: flex; gap: var(--space-md); flex-wrap: wrap;">
            <span class="badge badge-info">Target: ${longFormScript.duration}</span>
            <span class="badge badge-success">7 Sections</span>
            <span class="badge badge-warning">Tone: Calm Authority</span>
          </div>
        </div>

        ${longFormScript.sections.map(section => `
          <div class="script-block">
            <div class="script-timestamp">⏱ ${section.timestamp}</div>
            <div class="script-heading">${section.title}</div>
            <div class="script-direction">${section.direction}</div>
            <div class="script-text">${section.text}</div>
          </div>
        `).join('')}
      </div>

      <!-- Short #1 -->
      <div class="tab-content" id="tab-short1">
        <div class="card" style="margin-bottom: var(--space-xl);">
          <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-lg);">
            <span style="font-size: 1.5rem;">📱</span>
            <div>
              <div style="font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-tertiary); font-weight: 600;">Short #1 — ${shortsScripts.short1.type}</div>
              <h3 style="font-size: var(--text-lg);">${shortsScripts.short1.title}</h3>
            </div>
          </div>
          <div style="display: flex; gap: var(--space-md); flex-wrap: wrap;">
            <span class="badge badge-info">Duration: ${shortsScripts.short1.duration}</span>
            <span class="badge badge-warning">Fast + Curiosity-driven</span>
          </div>
        </div>
        <div class="script-block">
          <div class="script-direction">${shortsScripts.short1.direction}</div>
          <div class="script-text" style="white-space: pre-line;">${shortsScripts.short1.text}</div>
        </div>
      </div>

      <!-- Short #2 -->
      <div class="tab-content" id="tab-short2">
        <div class="card" style="margin-bottom: var(--space-xl);">
          <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-lg);">
            <span style="font-size: 1.5rem;">📱</span>
            <div>
              <div style="font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-tertiary); font-weight: 600;">Short #2 — ${shortsScripts.short2.type}</div>
              <h3 style="font-size: var(--text-lg);">${shortsScripts.short2.title}</h3>
            </div>
          </div>
          <div style="display: flex; gap: var(--space-md); flex-wrap: wrap;">
            <span class="badge badge-info">Duration: ${shortsScripts.short2.duration}</span>
            <span class="badge badge-warning">Identity + Strategic Urgency</span>
          </div>
        </div>
        <div class="script-block">
          <div class="script-direction">${shortsScripts.short2.direction}</div>
          <div class="script-text" style="white-space: pre-line;">${shortsScripts.short2.text}</div>
        </div>
      </div>

      <!-- Approval Bar -->
      <div class="approval-bar" id="approval-content">
        <div class="approval-status">
          <span class="status-dot pending" id="dot-content"></span>
          <span>Phase 4 — Awaiting Approval</span>
        </div>
        <div class="approval-actions">
          <button class="btn btn-danger btn-sm" data-action="reject" data-phase="content">✕ Reject</button>
          <button class="btn btn-success btn-sm" data-action="approve" data-phase="content">✓ Approve</button>
        </div>
      </div>
    </section>
  `;
}
