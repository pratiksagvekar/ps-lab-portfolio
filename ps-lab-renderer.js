/**
 * PS LAB v2 — Living Lab Renderer
 * Renders Active Builds, Hackathons, and Shipped sections from data
 */

class PSLabRenderer {
  constructor() {
    this.projectsContainer = null;
    this.activeBuildsContainer = null;
    this.hackathonsContainer = null;
    this.shippedContainer = null;
  }

  /**
 * Initialize and render all sections
 */
  init() {
    // Portfolio page (index.html)
    this.projectsContainer = document.getElementById('projects-container');

    // Lab page (lab.html)
    this.activeBuildsContainer = document.getElementById('active-builds-container');
    this.hackathonsContainer = document.getElementById('hackathons-container');
    this.shippedContainer = document.getElementById('shipped-container');

    if (this.projectsContainer) {
      this.renderProjects();
    }

    if (this.activeBuildsContainer) {
      this.renderActiveBuilds();
    }

    if (this.hackathonsContainer) {
      this.renderHackathons();
    }

    if (this.shippedContainer) {
      this.renderShippedWork();
    }
  }

  /**
   * Render Projects section (main portfolio - shipped work only)
   */
  renderProjects() {
    const shipped = getShippedBuilds();

    if (shipped.length === 0) {
      this.projectsContainer.innerHTML = '<p style="text-align: center; color: var(--color-text-muted);">No shipped projects yet.</p>';
      return;
    }

    const html = shipped.map(build => this.createProjectCard(build)).join('');
    this.projectsContainer.innerHTML = html;
  }

  /**
   * Create a project card (clean, no status badges)
   */
  createProjectCard(build) {
    const proofLinkHtml = build.proof_link
      ? `<a href="${build.proof_link}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="margin-top: var(--spacing-md);">
           View Project →
         </a>`
      : '';

    return `
      <div class="glass-card reveal" style="padding: var(--spacing-xl);">
        <h3 style="font-size: var(--font-size-2xl); margin-bottom: var(--spacing-sm); color: var(--color-text-primary);">${build.title}</h3>
        <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-md); font-size: var(--font-size-lg);">${build.description}</p>
        
        <div style="margin-bottom: var(--spacing-md);">
          <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-xs);"><strong>What I Built:</strong></p>
          <p style="color: var(--color-text-secondary);">${build.current_focus}</p>
        </div>

        <div style="display: flex; gap: var(--spacing-xs); flex-wrap: wrap; margin-bottom: var(--spacing-md);">
          ${build.tags.map(tag => `<span style="padding: 4px 12px; background: rgba(157, 143, 184, 0.15); color: var(--color-accent-primary); border-radius: var(--radius-sm); font-size: var(--font-size-sm); font-weight: var(--font-weight-medium);">${tag}</span>`).join('')}
        </div>

        ${proofLinkHtml}
      </div>
    `;
  }

  /**
   * Render Active Builds section
   */
  renderActiveBuilds() {
    const builds = getSortedBuilds();
    const activeOnly = builds.filter(b => b.status !== 'Shipped');

    if (activeOnly.length === 0) {
      this.activeBuildsContainer.innerHTML = '<p style="text-align: center; color: var(--color-text-muted);">No active builds at the moment.</p>';
      return;
    }

    const html = activeOnly.map(build => this.createBuildCard(build)).join('');
    this.activeBuildsContainer.innerHTML = html;
  }

  /**
   * Create a build card
   */
  createBuildCard(build) {
    const statusColors = {
      'Learning': 'rgba(99, 102, 241, 0.15)',
      'Building': 'rgba(16, 185, 129, 0.15)',
      'Paused': 'rgba(245, 158, 11, 0.15)',
      'Shipped': 'rgba(157, 143, 184, 0.15)'
    };

    const statusTextColors = {
      'Learning': '#6366f1',
      'Building': '#10b981',
      'Paused': '#f59e0b',
      'Shipped': '#9d8fb8'
    };

    const proofLinkHtml = build.proof_link
      ? `<a href="${build.proof_link}" target="_blank" rel="noopener noreferrer" style="color: var(--color-accent-primary); font-size: var(--font-size-sm); text-decoration: none; display: inline-flex; align-items: center; gap: 4px;">
           View Progress →
         </a>`
      : '';

    return `
      <div class="build-card glass-card" style="padding: var(--spacing-lg); margin-bottom: var(--spacing-md); border-left: 3px solid ${statusTextColors[build.status]};">
        <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: var(--spacing-sm);">
          <div>
            <h3 style="font-size: var(--font-size-xl); margin-bottom: var(--spacing-xs); color: var(--color-text-primary);">${build.title}</h3>
            <div style="display: flex; gap: var(--spacing-xs); align-items: center; flex-wrap: wrap;">
              <span style="display: inline-block; padding: 4px 12px; background: ${statusColors[build.status]}; color: ${statusTextColors[build.status]}; border-radius: var(--radius-sm); font-size: var(--font-size-xs); font-weight: var(--font-weight-semibold); text-transform: uppercase; letter-spacing: 0.05em;">
                ${build.status}
              </span>
              <span style="color: var(--color-text-muted); font-size: var(--font-size-sm);">
                Updated ${formatDate(build.last_updated)}
              </span>
            </div>
          </div>
        </div>

        <div style="margin-bottom: var(--spacing-sm);">
          <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-xs);"><strong>Current Focus:</strong></p>
          <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-sm);">${build.current_focus}</p>
          
          <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-xs);"><strong>Next Step:</strong></p>
          <p style="color: var(--color-text-secondary);">${build.next_step}</p>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div style="display: flex; gap: var(--spacing-xs); flex-wrap: wrap;">
            ${build.tags.map(tag => `<span style="padding: 2px 8px; background: rgba(157, 143, 184, 0.1); color: var(--color-text-muted); border-radius: var(--radius-sm); font-size: var(--font-size-xs);">${tag}</span>`).join('')}
          </div>
          ${proofLinkHtml}
        </div>
      </div>
    `;
  }

  /**
   * Render Hackathons section
   */
  renderHackathons() {
    const sorted = getSortedHackathons();

    if (sorted.length === 0) {
      this.hackathonsContainer.innerHTML = '<p style="text-align: center; color: var(--color-text-muted);">No hackathon attempts logged yet.</p>';
      return;
    }

    const html = sorted.map(hack => this.createHackathonCard(hack)).join('');
    this.hackathonsContainer.innerHTML = html;
  }

  /**
   * Create a hackathon card
   */
  createHackathonCard(hack) {
    const repoLinkHtml = hack.repo_or_doc_link
      ? `<a href="${hack.repo_or_doc_link}" target="_blank" rel="noopener noreferrer" style="color: var(--color-accent-primary); font-size: var(--font-size-sm); text-decoration: none; display: inline-flex; align-items: center; gap: 4px;">
           View Details →
         </a>`
      : '';

    return `
      <div class="hackathon-card glass-card" style="padding: var(--spacing-xl); margin-bottom: var(--spacing-lg);">
        <div style="margin-bottom: var(--spacing-md);">
          <h3 style="font-size: var(--font-size-2xl); margin-bottom: var(--spacing-xs); color: var(--color-text-primary);">${hack.event_name}</h3>
          <p style="color: var(--color-text-muted); font-size: var(--font-size-sm);">${formatHackathonDate(hack.date)}</p>
        </div>

        <div style="margin-bottom: var(--spacing-md);">
          <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-xs);"><strong>Problem:</strong></p>
          <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-md);">${hack.problem_statement}</p>

          <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-xs);"><strong>My Role:</strong></p>
          <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-md);">${hack.my_role}</p>

          <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-xs);"><strong>Constraints:</strong></p>
          <div style="display: flex; gap: var(--spacing-sm); flex-wrap: wrap; margin-bottom: var(--spacing-md);">
            <span style="padding: 6px 12px; background: rgba(157, 143, 184, 0.1); border-radius: var(--radius-sm); font-size: var(--font-size-sm); color: var(--color-text-secondary);">⏱ ${hack.constraints.time}</span>
            <span style="padding: 6px 12px; background: rgba(157, 143, 184, 0.1); border-radius: var(--radius-sm); font-size: var(--font-size-sm); color: var(--color-text-secondary);">👥 ${hack.constraints.team_size}</span>
            <span style="padding: 6px 12px; background: rgba(157, 143, 184, 0.1); border-radius: var(--radius-sm); font-size: var(--font-size-sm); color: var(--color-text-secondary);">🛠 ${hack.constraints.tech}</span>
          </div>
        </div>

        <div style="margin-bottom: var(--spacing-md);">
          <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-xs);"><strong>What I Built:</strong></p>
          <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-md);">${hack.what_i_built}</p>

          <div style="padding: var(--spacing-md); background: rgba(239, 68, 68, 0.08); border-left: 3px solid #ef4444; border-radius: var(--radius-sm); margin-bottom: var(--spacing-md);">
            <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-semibold);">What Broke or Failed:</p>
            <p style="color: var(--color-text-secondary); margin: 0;">${hack.what_broke_or_failed}</p>
          </div>

          <div style="padding: var(--spacing-md); background: rgba(16, 185, 129, 0.08); border-left: 3px solid #10b981; border-radius: var(--radius-sm);">
            <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-semibold);">What I Learned:</p>
            <p style="color: var(--color-text-secondary); margin: 0;">${hack.what_i_learned}</p>
          </div>
        </div>

        <div style="display: flex; justify-content: space-between; align-items: center;">
          <div style="display: flex; gap: var(--spacing-xs); flex-wrap: wrap;">
            ${hack.tags.map(tag => `<span style="padding: 2px 8px; background: rgba(157, 143, 184, 0.1); color: var(--color-text-muted); border-radius: var(--radius-sm); font-size: var(--font-size-xs);">${tag}</span>`).join('')}
          </div>
          ${repoLinkHtml}
        </div>
      </div>
    `;
  }

  /**
   * Render Shipped Work (auto-populated from Active Builds)
   */
  renderShippedWork() {
    const shipped = getShippedBuilds();

    if (shipped.length === 0) {
      this.shippedContainer.innerHTML = '<p style="text-align: center; color: var(--color-text-muted);">No shipped projects yet. Check Active Builds for work in progress.</p>';
      return;
    }

    const html = shipped.map(build => this.createShippedCard(build)).join('');
    this.shippedContainer.innerHTML = html;
  }

  /**
   * Create a shipped project card
   */
  createShippedCard(build) {
    const proofLinkHtml = build.proof_link
      ? `<a href="${build.proof_link}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary" style="margin-top: var(--spacing-md);">
           View Project →
         </a>`
      : '';

    return `
      <div class="shipped-card glass-card" style="padding: var(--spacing-xl); margin-bottom: var(--spacing-lg);">
        <h3 style="font-size: var(--font-size-2xl); margin-bottom: var(--spacing-sm); color: var(--color-text-primary);">${build.title}</h3>
        <p style="color: var(--color-text-secondary); margin-bottom: var(--spacing-md);">${build.description}</p>
        
        <div style="display: flex; gap: var(--spacing-xs); flex-wrap: wrap; margin-bottom: var(--spacing-md);">
          ${build.tags.map(tag => `<span style="padding: 4px 12px; background: rgba(157, 143, 184, 0.15); color: var(--color-accent-primary); border-radius: var(--radius-sm); font-size: var(--font-size-sm); font-weight: var(--font-weight-medium);">${tag}</span>`).join('')}
        </div>

        ${proofLinkHtml}
      </div>
    `;
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const renderer = new PSLabRenderer();
  renderer.init();
});
