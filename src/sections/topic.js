import { selectedTopic } from '../data/trends.js';

export function renderTopic() {
    return `
    <section id="topic" class="section">
      <div class="section-header">
        <span class="section-phase-badge">🎯 Phase 2</span>
        <h2>Topic Selection</h2>
        <p>Highest leverage topic selected based on growth, positioning, and retention potential</p>
      </div>

      <!-- Winner Card -->
      <div class="card animate-fade-in" style="border-color: rgba(108, 92, 231, 0.3); background: linear-gradient(135deg, rgba(108, 92, 231, 0.08) 0%, rgba(0, 184, 148, 0.04) 100%);">
        <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-xl);">
          <span style="font-size: 2rem;">👑</span>
          <div>
            <div style="font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.1em; color: var(--accent-primary); font-weight: 700; margin-bottom: 4px;">Selected Topic</div>
            <h3 style="font-size: var(--text-xl);">${selectedTopic.title}</h3>
          </div>
        </div>

        <!-- Selection Criteria -->
        <div style="display: grid; gap: var(--space-md);">
          ${selectedTopic.criteria.map(c => `
            <div style="display: flex; align-items: flex-start; gap: var(--space-lg); padding: var(--space-lg); background: rgba(255, 255, 255, 0.02); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
              <div style="flex-shrink: 0;">
                <span style="font-size: 1.5rem;">${c.emoji}</span>
              </div>
              <div style="flex: 1;">
                <div style="display: flex; align-items: center; gap: var(--space-sm); margin-bottom: 4px;">
                  <span style="font-weight: 700; color: var(--text-primary); font-size: var(--text-sm);">${c.key}</span>
                  <span class="badge badge-success">${c.rating}</span>
                </div>
                <div style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6;">${c.detail}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Summary Metrics -->
      <div class="card" style="margin-top: var(--space-xl);">
        <div class="card-header">
          <h3 class="card-title">Summary Metrics</h3>
        </div>
        ${Object.entries(selectedTopic.metrics).map(([key, val]) => `
          <div class="metric-row">
            <span class="metric-label">${key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase())}</span>
            <span class="metric-value">${val}</span>
          </div>
        `).join('')}
      </div>

      <!-- Approval Bar -->
      <div class="approval-bar" id="approval-topic">
        <div class="approval-status">
          <span class="status-dot pending" id="dot-topic"></span>
          <span>Phase 2 — Awaiting Approval</span>
        </div>
        <div class="approval-actions">
          <button class="btn btn-danger btn-sm" data-action="reject" data-phase="topic">✕ Reject</button>
          <button class="btn btn-success btn-sm" data-action="approve" data-phase="topic">✓ Approve</button>
        </div>
      </div>
    </section>
  `;
}
