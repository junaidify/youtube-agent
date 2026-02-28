import { trends, trendFormula } from '../data/trends.js';

export function renderTrends() {
    return `
    <section id="trends" class="section">
      <div class="section-header">
        <span class="section-phase-badge">🔥 Phase 1</span>
        <h2>Trend Discovery</h2>
        <p>AI-related trends analyzed from YouTube, Google Trends, X (Twitter), and Reddit</p>
      </div>

      <!-- Trend Score Formula -->
      <div class="formula-display">
        Trend Score = ${trendFormula}
      </div>

      <!-- Trend Cards -->
      <div style="display: grid; gap: var(--space-lg); margin-bottom: var(--space-2xl);">
        ${trends.map((t, i) => `
          <div class="trend-card ${t.isWinner ? 'winner' : ''} animate-fade-in-up stagger-${i + 1}">
            <div style="display: flex; align-items: flex-start; gap: var(--space-xl);">
              <div class="trend-rank">#${t.rank}</div>
              <div style="flex: 1;">
                <div class="trend-name">${t.title}</div>
                <div class="trend-score-bar">
                  <div class="trend-score-fill" style="width: ${t.score}%"></div>
                </div>
                <div style="display: flex; align-items: center; gap: var(--space-md); margin-bottom: var(--space-md);">
                  <span class="badge badge-score">${t.score}/100</span>
                  <span class="badge risk-${t.risk}">${t.risk === 'low' ? '🟢 Low Risk' : t.risk === 'medium' ? '🟡 Medium Risk' : '🔴 High Risk'}</span>
                </div>
                <div class="trend-description"><strong>Why trending:</strong> ${t.whyTrending}</div>
                <div class="trend-description" style="margin-top: var(--space-sm);"><strong>Builder relevance:</strong> ${t.builderRelevance}</div>
                <div class="trend-description" style="margin-top: var(--space-sm); font-size: var(--text-xs); color: var(--text-tertiary);"><strong>Risk note:</strong> ${t.riskNote}</div>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Detailed Score Breakdown Table -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Detailed Score Breakdown</h3>
        </div>
        <div style="overflow-x: auto;">
          <table class="data-table">
            <thead>
              <tr>
                <th>Topic</th>
                <th>View Velocity (35%)</th>
                <th>Engagement (25%)</th>
                <th>Search Growth (20%)</th>
                <th>Monetization (10%)</th>
                <th>Curiosity (10%)</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              ${trends.map(t => `
                <tr class="${t.isWinner ? 'highlight-row' : ''}">
                  <td style="font-weight: 600; color: var(--text-primary);">${t.title.length > 35 ? t.title.substring(0, 35) + '…' : t.title}</td>
                  <td>${t.breakdown.viewVelocity} × 0.35 = ${(t.breakdown.viewVelocity * 0.35).toFixed(1)}</td>
                  <td>${t.breakdown.engagement} × 0.25 = ${(t.breakdown.engagement * 0.25).toFixed(1)}</td>
                  <td>${t.breakdown.searchGrowth} × 0.20 = ${(t.breakdown.searchGrowth * 0.20).toFixed(1)}</td>
                  <td>${t.breakdown.monetization} × 0.10 = ${(t.breakdown.monetization * 0.10).toFixed(1)}</td>
                  <td>${t.breakdown.curiosity} × 0.10 = ${(t.breakdown.curiosity * 0.10).toFixed(1)}</td>
                  <td style="font-weight: 800; color: var(--text-primary);">${t.score}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Charts -->
      <div class="chart-grid" style="margin-top: var(--space-xl);">
        <div class="chart-container">
          <div class="chart-title">Topic vs. Trend Score</div>
          <div class="chart-wrapper">
            <canvas id="barChart"></canvas>
          </div>
        </div>
        <div class="chart-container">
          <div class="chart-title">Search Interest Over 7 Days</div>
          <div class="chart-wrapper">
            <canvas id="lineChart"></canvas>
          </div>
        </div>
        <div class="chart-container">
          <div class="chart-title">Audience Intent Split</div>
          <div class="chart-wrapper">
            <canvas id="pieChart"></canvas>
          </div>
        </div>
      </div>

      <!-- Approval Bar -->
      <div class="approval-bar" id="approval-trends">
        <div class="approval-status">
          <span class="status-dot pending" id="dot-trends"></span>
          <span>Phase 1 — Awaiting Approval</span>
        </div>
        <div class="approval-actions">
          <button class="btn btn-danger btn-sm" data-action="reject" data-phase="trends">✕ Reject</button>
          <button class="btn btn-success btn-sm" data-action="approve" data-phase="trends">✓ Approve</button>
        </div>
      </div>
    </section>
  `;
}
