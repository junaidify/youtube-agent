export function renderDashboard() {
    return `
    <section id="dashboard" class="section active">
      <div class="section-header">
        <span class="section-phase-badge">📊 Overview</span>
        <h2>AI Content Pipeline</h2>
        <p>Daily production dashboard for the AI News + Tech Leverage + Builder Motivation niche</p>
      </div>

      <!-- Hero Stats -->
      <div class="card-grid-3 animate-fade-in">
        <div class="stat-card stagger-1 animate-fade-in-up">
          <div class="stat-icon" style="background: rgba(108, 92, 231, 0.12)">🎯</div>
          <div class="stat-value text-gradient">AI + Tech</div>
          <div class="stat-label">Channel Niche</div>
        </div>
        <div class="stat-card stagger-2 animate-fade-in-up">
          <div class="stat-icon" style="background: rgba(0, 184, 148, 0.12)">📅</div>
          <div class="stat-value text-gradient-secondary">Daily</div>
          <div class="stat-label">Output Frequency</div>
        </div>
        <div class="stat-card stagger-3 animate-fade-in-up">
          <div class="stat-icon" style="background: rgba(253, 203, 110, 0.12)">💰</div>
          <div class="stat-value" style="color: var(--accent-warning)">60 Days</div>
          <div class="stat-label">AdSense Target</div>
        </div>
      </div>

      <!-- Daily Output Plan -->
      <div class="card" style="margin-top: var(--space-xl)">
        <div class="card-header">
          <h3 class="card-title">Daily Output Plan</h3>
          <span class="badge badge-info">Active</span>
        </div>
        <div class="card-grid-3">
          <div style="padding: var(--space-lg); background: rgba(108, 92, 231, 0.06); border-radius: var(--radius-md); border: 1px solid rgba(108, 92, 231, 0.15);">
            <div style="font-size: 1.5rem; margin-bottom: var(--space-sm);">🎬</div>
            <div style="font-weight: 700; color: var(--text-primary); margin-bottom: 4px;">1 Long-form Video</div>
            <div style="font-size: var(--text-xs); color: var(--text-tertiary);">8–10 minutes</div>
          </div>
          <div style="padding: var(--space-lg); background: rgba(0, 184, 148, 0.06); border-radius: var(--radius-md); border: 1px solid rgba(0, 184, 148, 0.15);">
            <div style="font-size: 1.5rem; margin-bottom: var(--space-sm);">📱</div>
            <div style="font-weight: 700; color: var(--text-primary); margin-bottom: 4px;">2 Shorts</div>
            <div style="font-size: var(--text-xs); color: var(--text-tertiary);">Same topic, different angles</div>
          </div>
          <div style="padding: var(--space-lg); background: rgba(253, 203, 110, 0.06); border-radius: var(--radius-md); border: 1px solid rgba(253, 203, 110, 0.15);">
            <div style="font-size: 1.5rem; margin-bottom: var(--space-sm);">✅</div>
            <div style="font-weight: 700; color: var(--text-primary); margin-bottom: 4px;">Human Approval</div>
            <div style="font-size: var(--text-xs); color: var(--text-tertiary);">Required before publishing</div>
          </div>
        </div>
      </div>

      <!-- Pipeline Phases -->
      <div class="card" style="margin-top: var(--space-xl)">
        <div class="card-header">
          <h3 class="card-title">Pipeline Phases</h3>
        </div>
        <div id="dashboardPhases"></div>
      </div>

      <!-- Constraints -->
      <div class="card" style="margin-top: var(--space-xl)">
        <div class="card-header">
          <h3 class="card-title">Agent Constraints</h3>
        </div>
        <div style="display: grid; gap: var(--space-sm);">
          ${[
            ['🚫', 'No copyrighted script reuse'],
            ['📎', 'Cite factual claims where relevant'],
            ['⚠️', 'Flag uncertain assumptions'],
            ['🎯', 'Avoid clickbait that damages trust'],
            ['🏗️', 'Maintain consistent builder positioning']
        ].map(([icon, text]) => `
            <div style="display: flex; align-items: center; gap: var(--space-md); padding: var(--space-md); background: var(--bg-glass); border-radius: var(--radius-sm);">
              <span>${icon}</span>
              <span style="font-size: var(--text-sm); color: var(--text-secondary);">${text}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderDashboardPhases(approvalState) {
    const phases = [
        { id: 'trends', icon: '🔥', name: 'Trend Discovery', desc: 'Analyze AI-related trends using multiple sources' },
        { id: 'topic', icon: '🎯', name: 'Topic Selection', desc: 'Select highest leverage topic' },
        { id: 'research', icon: '📑', name: 'Research Pack', desc: 'Generate executive summary and data tables' },
        { id: 'content', icon: '🎬', name: 'Content Scripts', desc: 'Long-form + 2 Shorts scripts' },
        { id: 'production', icon: '🎥', name: 'Production Prep', desc: 'Scene breakdown, visual prompts, SRT' },
        { id: 'upload', icon: '🚀', name: 'Upload Pack', desc: 'Titles, tags, thumbnail hooks, CTR prediction' }
    ];

    const el = document.getElementById('dashboardPhases');
    if (!el) return;

    el.innerHTML = phases.map((p, i) => {
        const status = approvalState[p.id] || 'pending';
        const statusClass = status === 'approved' ? 'badge-success' : status === 'rejected' ? 'badge-danger' : 'badge-warning';
        const statusText = status.charAt(0).toUpperCase() + status.slice(1);
        return `
      <div class="metric-row" style="cursor: pointer;" data-nav="${p.id}">
        <div style="display: flex; align-items: center; gap: var(--space-md);">
          <span style="font-size: 1.25rem;">${p.icon}</span>
          <div>
            <div style="font-weight: 600; color: var(--text-primary); font-size: var(--text-sm);">Phase ${i + 1}: ${p.name}</div>
            <div style="font-size: var(--text-xs); color: var(--text-tertiary);">${p.desc}</div>
          </div>
        </div>
        <span class="badge ${statusClass}">${statusText}</span>
      </div>
    `;
    }).join('');
}
