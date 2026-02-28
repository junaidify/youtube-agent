import { researchPack } from '../data/content.js';
import { csvData } from '../data/trends.js';

export function renderResearch() {
    return `
    <section id="research" class="section">
      <div class="section-header">
        <span class="section-phase-badge">📑 Phase 3</span>
        <h2>Research Pack</h2>
        <p>Comprehensive research document with executive summary, insights, and data exports</p>
      </div>

      <!-- Executive Summary -->
      <div class="card animate-fade-in">
        <div class="card-header">
          <h3 class="card-title">Executive Summary</h3>
          <span class="badge badge-info">487 words</span>
        </div>
        <div style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.8;">
          ${researchPack.executiveSummary}
        </div>
      </div>

      <!-- Key Insights -->
      <div class="card" style="margin-top: var(--space-xl);">
        <div class="card-header">
          <h3 class="card-title">Key Insights</h3>
        </div>
        <div style="display: grid; gap: var(--space-md);">
          ${researchPack.keyInsights.map((insight, i) => `
            <div style="display: flex; gap: var(--space-md); padding: var(--space-lg); background: var(--bg-glass); border-radius: var(--radius-md);">
              <div style="flex-shrink: 0; width: 32px; height: 32px; background: var(--gradient-primary); border-radius: var(--radius-sm); display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: var(--text-sm); color: white;">${i + 1}</div>
              <div>
                <div style="font-weight: 700; color: var(--text-primary); font-size: var(--text-sm); margin-bottom: 4px;">${insight.title}</div>
                <div style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6;">${insight.detail}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Why It Matters for Builders -->
      <div class="card" style="margin-top: var(--space-xl);">
        <div class="card-header">
          <h3 class="card-title">Why This Matters for Ambitious Builders</h3>
        </div>
        <div style="display: grid; gap: var(--space-md);">
          ${researchPack.builderMatters.map(item => `
            <div style="padding: var(--space-lg); background: var(--bg-glass); border-radius: var(--radius-md); border-left: 3px solid var(--accent-primary);">
              <div style="font-weight: 700; color: var(--accent-primary); font-size: var(--text-sm); margin-bottom: 4px;">${item.audience}:</div>
              <div style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6;">${item.takeaway}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Tactical Angle -->
      <div class="card" style="margin-top: var(--space-xl);">
        <div class="card-header">
          <h3 class="card-title">Tactical Opportunity Angle</h3>
        </div>
        <div style="font-size: var(--text-lg); font-weight: 700; color: var(--text-primary); margin-bottom: var(--space-lg); padding: var(--space-lg); background: rgba(108, 92, 231, 0.06); border-radius: var(--radius-md); border-left: 3px solid var(--accent-primary);">
          "${researchPack.tacticalAngle.headline}"
        </div>
        <div style="display: grid; gap: var(--space-sm);">
          ${researchPack.tacticalAngle.plays.map((play, i) => `
            <div style="display: flex; gap: var(--space-md); padding: var(--space-md); font-size: var(--text-sm); color: var(--text-secondary);">
              <span style="color: var(--accent-secondary); font-weight: 700;">${i + 1}.</span>
              <span>${play}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Risk / Reality Check -->
      <div class="card" style="margin-top: var(--space-xl);">
        <div class="card-header">
          <h3 class="card-title">Risk / Reality Check</h3>
        </div>
        ${researchPack.risks.map(r => `
          <div class="info-alert warning" style="margin-bottom: var(--space-md);">
            <span>⚠️</span>
            <div>
              <strong>${r.type}:</strong> ${r.detail}
            </div>
          </div>
        `).join('')}
      </div>

      <!-- CSV Data Export -->
      <div class="card" style="margin-top: var(--space-xl);">
        <div class="card-header">
          <h3 class="card-title">CSV Data Export</h3>
          <button class="btn btn-ghost btn-sm" id="downloadCsv">📥 Download CSV</button>
        </div>
        <pre style="font-size: var(--text-xs); overflow-x: auto;">${csvData}</pre>
      </div>

      <!-- Approval Bar -->
      <div class="approval-bar" id="approval-research">
        <div class="approval-status">
          <span class="status-dot pending" id="dot-research"></span>
          <span>Phase 3 — Awaiting Approval</span>
        </div>
        <div class="approval-actions">
          <button class="btn btn-danger btn-sm" data-action="reject" data-phase="research">✕ Reject</button>
          <button class="btn btn-success btn-sm" data-action="approve" data-phase="research">✓ Approve</button>
        </div>
      </div>
    </section>
  `;
}
