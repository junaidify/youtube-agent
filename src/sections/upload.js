import { uploadMetadata } from '../data/content.js';

export function renderUpload() {
    return `
    <section id="upload" class="section">
      <div class="section-header">
        <span class="section-phase-badge">🚀 Phase 6</span>
        <h2>Upload Pack</h2>
        <p>Optimized titles, SEO, tags, thumbnail hooks, and performance predictions</p>
      </div>

      <!-- Title Options -->
      <div class="card animate-fade-in">
        <div class="card-header">
          <h3 class="card-title">Optimized Titles</h3>
          <span class="badge badge-info">3 options</span>
        </div>
        ${uploadMetadata.titles.map((title, i) => `
          <div class="title-option ${i === 0 ? 'selected' : ''}" data-title-idx="${i}">
            <div class="option-number">${i + 1}</div>
            <div class="option-text">${title}</div>
          </div>
        `).join('')}
      </div>

      <!-- SEO Description -->
      <div class="card" style="margin-top: var(--space-xl);">
        <div class="card-header">
          <h3 class="card-title">SEO Description</h3>
          <button class="btn btn-ghost btn-sm" id="copySeoDesc">📋 Copy</button>
        </div>
        <pre style="white-space: pre-wrap; font-family: var(--font-sans); font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.7;">${uploadMetadata.seoDescription}</pre>
      </div>

      <!-- Tags -->
      <div class="card" style="margin-top: var(--space-xl);">
        <div class="card-header">
          <h3 class="card-title">Tags</h3>
          <span class="badge badge-info">${uploadMetadata.tags.length} tags</span>
        </div>
        <div class="tag-cloud">
          ${uploadMetadata.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
      </div>

      <!-- Thumbnail Hooks -->
      <div class="card" style="margin-top: var(--space-xl);">
        <div class="card-header">
          <h3 class="card-title">Thumbnail Hook Texts</h3>
        </div>
        <div class="card-grid-3">
          ${uploadMetadata.thumbnailHooks.map((hook, i) => `
            <div style="padding: var(--space-xl); text-align: center; background: var(--gradient-hero); border-radius: var(--radius-md); border: 1px solid var(--border-subtle);">
              <div style="font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.1em; color: var(--text-tertiary); margin-bottom: var(--space-sm);">Option ${i + 1}</div>
              <div style="font-size: var(--text-xl); font-weight: 900; color: var(--text-primary); letter-spacing: -0.02em;">${hook}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Pinned Comment -->
      <div class="card" style="margin-top: var(--space-xl);">
        <div class="card-header">
          <h3 class="card-title">Pinned Comment Strategy</h3>
          <button class="btn btn-ghost btn-sm" id="copyPinnedComment">📋 Copy</button>
        </div>
        <div style="padding: var(--space-lg); background: var(--bg-secondary); border-radius: var(--radius-md); font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.8; white-space: pre-line;">${uploadMetadata.pinnedComment}</div>
      </div>

      <!-- Performance Predictions -->
      <div class="card-grid" style="margin-top: var(--space-xl);">
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Predicted CTR</h3>
          </div>
          <div style="font-size: var(--text-3xl); font-weight: 900; background: var(--gradient-primary); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: var(--space-md);">${uploadMetadata.predictions.ctr}</div>
          <div style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6;">${uploadMetadata.predictions.ctrReason}</div>
        </div>
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">Predicted Retention</h3>
          </div>
          <div style="font-size: var(--text-3xl); font-weight: 900; background: var(--gradient-secondary); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; margin-bottom: var(--space-md);">${uploadMetadata.predictions.retention}</div>
          <div style="font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.6;">${uploadMetadata.predictions.retentionReason}</div>
        </div>
      </div>

      <!-- Approval Bar -->
      <div class="approval-bar" id="approval-upload">
        <div class="approval-status">
          <span class="status-dot pending" id="dot-upload"></span>
          <span>Phase 6 — Awaiting Approval</span>
        </div>
        <div class="approval-actions">
          <button class="btn btn-danger btn-sm" data-action="reject" data-phase="upload">✕ Reject</button>
          <button class="btn btn-success btn-sm" data-action="approve" data-phase="upload">✓ Approve</button>
        </div>
      </div>
    </section>
  `;
}
