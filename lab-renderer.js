/**
 * PS LAB - Lab Renderer with Interactive Entry Form Builder + LocalStorage Persistence
 * Generates valid JS objects and saves drafts to localStorage
 */

const LOCALSTORAGE_KEY = 'labDraftEntries';

class LabRenderer {
  constructor() {
    this.labContainer = null;
    this.filterButtons = null;
    this.currentFilter = 'all';
    this.entryModal = null;
    this.currentEntryType = null;
    this.draftEntries = this.loadDraftEntries();
    this.allEntries = this.mergeEntries();
  }

  /**
   * Load draft entries from localStorage
   */
  loadDraftEntries() {
    try {
      const stored = localStorage.getItem(LOCALSTORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading draft entries:', error);
      return [];
    }
  }

  /**
   * Save draft entries to localStorage
   */
  saveDraftEntries() {
    try {
      localStorage.setItem(LOCALSTORAGE_KEY, JSON.stringify(this.draftEntries));
    } catch (error) {
      console.error('Error saving draft entries:', error);
    }
  }

  /**
   * Merge static and draft entries
   * Draft entries appear first
   */
  mergeEntries() {
    // Mark draft entries
    const draftsWithFlag = this.draftEntries.map(entry => ({
      ...entry,
      isDraft: true
    }));

    // Mark static entries
    const staticsWithFlag = labEntries.map(entry => ({
      ...entry,
      isDraft: false
    }));

    // Drafts first, then static
    return [...draftsWithFlag, ...staticsWithFlag];
  }

  /**
   * Add a new draft entry
   */
  addDraftEntry(entry) {
    // Check for duplicate ID
    const existingIds = this.allEntries.map(e => e.id);
    if (existingIds.includes(entry.id)) {
      const confirmed = confirm(
        `An entry with ID "${entry.id}" already exists. Add anyway with a modified ID?`
      );
      if (confirmed) {
        entry.id = `${entry.id}-${Date.now()}`;
      } else {
        return false;
      }
    }

    this.draftEntries.push(entry);
    this.saveDraftEntries();
    this.allEntries = this.mergeEntries();
    return true;
  }

  /**
   * Remove a draft entry
   */
  removeDraftEntry(id) {
    this.draftEntries = this.draftEntries.filter(entry => entry.id !== id);
    this.saveDraftEntries();
    this.allEntries = this.mergeEntries();
    this.render();
  }

  /**
   * Clear all draft entries
   */
  clearAllDrafts() {
    const confirmed = confirm(
      `Are you sure you want to clear all ${this.draftEntries.length} local draft(s)?`
    );
    if (confirmed) {
      this.draftEntries = [];
      this.saveDraftEntries();
      this.allEntries = this.mergeEntries();
      this.render();
    }
  }

  /**
   * Initialize renderer
   */
  init() {
    this.labContainer = document.getElementById('lab-container');
    this.filterButtons = document.querySelectorAll('.lab-filter-btn');

    if (!this.labContainer) return;

    // Set up filter buttons
    this.filterButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const filter = e.target.dataset.filter;
        this.setFilter(filter);
      });
    });

    // Set up Add Entry button
    this.setupAddEntryButton();

    // Set up Clear Drafts button (if exists)
    this.setupClearDraftsButton();

    // Create entry form modal
    this.createEntryFormModal();

    // Initial render
    this.render();
  }

  /**
   * Set up Clear Drafts button
   */
  setupClearDraftsButton() {
    const clearBtn = document.getElementById('clear-drafts-btn');
    if (clearBtn) {
      // Update button visibility and count
      this.updateClearDraftsButton();

      clearBtn.addEventListener('click', () => {
        this.clearAllDrafts();
      });
    }
  }

  /**
   * Update Clear Drafts button visibility and count
   */
  updateClearDraftsButton() {
    const clearBtn = document.getElementById('clear-drafts-btn');
    if (clearBtn) {
      const count = this.draftEntries.length;
      if (count > 0) {
        clearBtn.style.display = 'inline-flex';
        clearBtn.querySelector('.draft-count').textContent = count;
      } else {
        clearBtn.style.display = 'none';
      }
    }
  }

  /**
   * Set up Add Entry button
   */
  setupAddEntryButton() {
    const addBtn = document.getElementById('add-entry-btn');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        this.showEntryFormModal();
      });
    }
  }

  /**
   * Create entry form modal
   */
  createEntryFormModal() {
    const modal = document.createElement('div');
    modal.id = 'entry-modal';
    modal.style.cssText = `
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.85);
            z-index: 9999;
            align-items: center;
            justify-content: center;
            padding: var(--spacing-lg);
            overflow-y: auto;
        `;

    modal.innerHTML = `
            <div style="
                background: var(--color-bg-primary);
                border: 1px solid var(--glass-border);
                border-radius: var(--radius-lg);
                max-width: 800px;
                width: 100%;
                padding: var(--spacing-2xl);
                position: relative;
                margin: var(--spacing-2xl) auto;
            ">
                <button id="close-entry-modal" style="
                    position: absolute;
                    top: var(--spacing-md);
                    right: var(--spacing-md);
                    background: none;
                    border: none;
                    color: var(--color-text-secondary);
                    font-size: 24px;
                    cursor: pointer;
                    padding: var(--spacing-xs);
                    line-height: 1;
                ">&times;</button>

                <h2 style="
                    font-size: var(--font-size-2xl);
                    color: var(--color-text-primary);
                    margin-bottom: var(--spacing-md);
                ">Add Lab Entry</h2>

                <!-- Step 1: Type Selection -->
                <div id="type-selection" style="margin-bottom: var(--spacing-xl);">
                    <p style="
                        color: var(--color-text-secondary);
                        margin-bottom: var(--spacing-md);
                        font-weight: var(--font-weight-semibold);
                    ">What do you want to add?</p>
                    <div style="display: flex; gap: var(--spacing-md); flex-wrap: wrap;">
                        <label style="
                            display: flex;
                            align-items: center;
                            gap: var(--spacing-sm);
                            padding: var(--spacing-md);
                            background: rgba(157, 143, 184, 0.05);
                            border: 2px solid rgba(157, 143, 184, 0.2);
                            border-radius: var(--radius-md);
                            cursor: pointer;
                            transition: all 0.2s ease;
                            flex: 1;
                            min-width: 200px;
                        " class="type-option">
                            <input type="radio" name="entry-type" value="active" style="cursor: pointer;">
                            <span style="color: var(--color-text-primary); font-weight: var(--font-weight-medium);">🧪 Active Build</span>
                        </label>
                        <label style="
                            display: flex;
                            align-items: center;
                            gap: var(--spacing-sm);
                            padding: var(--spacing-md);
                            background: rgba(157, 143, 184, 0.05);
                            border: 2px solid rgba(157, 143, 184, 0.2);
                            border-radius: var(--radius-md);
                            cursor: pointer;
                            transition: all 0.2s ease;
                            flex: 1;
                            min-width: 200px;
                        " class="type-option">
                            <input type="radio" name="entry-type" value="hackathon" style="cursor: pointer;">
                            <span style="color: var(--color-text-primary); font-weight: var(--font-weight-medium);">⚡ Hackathon</span>
                        </label>
                    </div>
                </div>

                <!-- Step 2: Dynamic Form -->
                <div id="entry-form-container" style="display: none;">
                    <form id="entry-form">
                        <!-- Form fields will be inserted here dynamically -->
                    </form>

                    <div style="display: flex; gap: var(--spacing-md); margin-top: var(--spacing-lg);">
                        <button type="button" id="add-to-lab-btn" style="
                            flex: 1;
                            padding: var(--spacing-md) var(--spacing-lg);
                            background: var(--color-accent-primary);
                            color: white;
                            border: none;
                            border-radius: var(--radius-md);
                            font-weight: var(--font-weight-semibold);
                            cursor: pointer;
                            transition: all 0.2s ease;
                        ">Add to Lab</button>
                        <button type="button" id="reset-form-btn" style="
                            padding: var(--spacing-md) var(--spacing-lg);
                            background: rgba(157, 143, 184, 0.1);
                            color: var(--color-text-secondary);
                            border: 1px solid rgba(157, 143, 184, 0.3);
                            border-radius: var(--radius-md);
                            font-weight: var(--font-weight-medium);
                            cursor: pointer;
                            transition: all 0.2s ease;
                        ">Reset</button>
                    </div>

                    <!-- Developer View Toggle -->
                    <div style="margin-top: var(--spacing-lg); text-align: center;">
                        <a href="#" id="toggle-dev-view" style="
                            color: var(--color-text-muted);
                            font-size: var(--font-size-sm);
                            text-decoration: none;
                            cursor: pointer;
                        ">▶ View generated object</a>
                    </div>

                    <!-- Developer View (Hidden by default) -->
                    <div id="developer-view" style="display: none; margin-top: var(--spacing-md);">
                        <p style="
                            color: var(--color-text-muted);
                            margin-bottom: var(--spacing-sm);
                            font-size: var(--font-size-sm);
                            font-style: italic;
                        ">Developer view - Read-only JSON object</p>
                        <pre id="generated-code" style="
                            background: rgba(0, 0, 0, 0.4);
                            border: 1px solid var(--glass-border);
                            border-radius: var(--radius-sm);
                            padding: var(--spacing-md);
                            color: var(--color-text-secondary);
                            font-size: var(--font-size-sm);
                            overflow-x: auto;
                            margin-bottom: var(--spacing-md);
                            font-family: 'Courier New', monospace;
                            max-height: 300px;
                            overflow-y: auto;
                        "></pre>
                        <div style="display: flex; gap: var(--spacing-md); flex-wrap: wrap;">
                            <button id="copy-code-btn" style="
                                padding: var(--spacing-sm) var(--spacing-lg);
                                background: rgba(157, 143, 184, 0.1);
                                color: var(--color-text-primary);
                                border: 1px solid rgba(157, 143, 184, 0.3);
                                border-radius: var(--radius-md);
                                font-weight: var(--font-weight-medium);
                                cursor: pointer;
                                transition: all 0.2s ease;
                                font-size: var(--font-size-sm);
                            ">Copy to Clipboard</button>
                            <p id="copy-feedback" style="
                                display: none;
                                color: #10b981;
                                margin: 0;
                                padding: var(--spacing-sm) 0;
                                font-size: var(--font-size-sm);
                            ">✓ Copied!</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

    document.body.appendChild(modal);
    this.entryModal = modal;

    // Set up event listeners
    this.setupModalEventListeners();
  }

  /**
   * Set up modal event listeners
   */
  setupModalEventListeners() {
    const modal = this.entryModal;

    // Close button
    const closeBtn = modal.querySelector('#close-entry-modal');
    closeBtn.addEventListener('click', () => this.hideEntryFormModal());

    // Click outside to close
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        this.hideEntryFormModal();
      }
    });

    // Type selection
    const typeRadios = modal.querySelectorAll('input[name="entry-type"]');
    typeRadios.forEach(radio => {
      radio.addEventListener('change', (e) => {
        this.currentEntryType = e.target.value;
        this.showEntryForm();
        // Update label styles
        modal.querySelectorAll('.type-option').forEach(label => {
          if (label.querySelector('input').checked) {
            label.style.borderColor = 'var(--color-accent-primary)';
            label.style.background = 'rgba(157, 143, 184, 0.15)';
          } else {
            label.style.borderColor = 'rgba(157, 143, 184, 0.2)';
            label.style.background = 'rgba(157, 143, 184, 0.05)';
          }
        });
      });
    });

    // Add to Lab button (primary action)
    const addToLabBtn = modal.querySelector('#add-to-lab-btn');
    addToLabBtn.addEventListener('click', () => this.addToLab());

    // Reset button
    const resetBtn = modal.querySelector('#reset-form-btn');
    resetBtn.addEventListener('click', () => this.resetForm());

    // Developer view toggle
    const toggleDevView = modal.querySelector('#toggle-dev-view');
    if (toggleDevView) {
      toggleDevView.addEventListener('click', (e) => {
        e.preventDefault();
        this.toggleDeveloperView();
      });
    }

    // Copy button (in developer view)
    const copyBtn = modal.querySelector('#copy-code-btn');
    const feedback = modal.querySelector('#copy-feedback');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const code = modal.querySelector('#generated-code').textContent;
        navigator.clipboard.writeText(code).then(() => {
          feedback.style.display = 'block';
          setTimeout(() => {
            feedback.style.display = 'none';
          }, 3000);
        });
      });
    }
  }

  /**
   * Show entry form modal
   */
  showEntryFormModal() {
    if (this.entryModal) {
      this.entryModal.style.display = 'flex';
      this.resetForm();
    }
  }

  /**
   * Hide entry form modal
   */
  hideEntryFormModal() {
    if (this.entryModal) {
      this.entryModal.style.display = 'none';
      this.resetForm();
    }
  }

  /**
   * Show entry form based on selected type
   */
  showEntryForm() {
    const formContainer = this.entryModal.querySelector('#entry-form-container');
    const form = this.entryModal.querySelector('#entry-form');

    formContainer.style.display = 'block';

    if (this.currentEntryType === 'active') {
      form.innerHTML = this.getActiveBuildFormHTML();
    } else if (this.currentEntryType === 'hackathon') {
      form.innerHTML = this.getHackathonFormHTML();
    }
  }

  /**
   * Get Active Build form HTML
   */
  getActiveBuildFormHTML() {
    return `
            <div style="display: flex; flex-direction: column; gap: var(--spacing-md);">
                <div>
                    <label style="display: block; color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-medium);">
                        Title *
                    </label>
                    <input type="text" id="title" required style="
                        width: 100%;
                        padding: var(--spacing-sm);
                        background: rgba(0, 0, 0, 0.3);
                        border: 1px solid rgba(157, 143, 184, 0.3);
                        border-radius: var(--radius-sm);
                        color: var(--color-text-primary);
                        font-size: var(--font-size-base);
                    " placeholder="e.g., PS LAB v2 — Living Lab System">
                </div>

                <div>
                    <label style="display: block; color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-medium);">
                        Status *
                    </label>
                    <select id="status" required style="
                        width: 100%;
                        padding: var(--spacing-sm);
                        background: rgba(0, 0, 0, 0.3);
                        border: 1px solid rgba(157, 143, 184, 0.3);
                        border-radius: var(--radius-sm);
                        color: var(--color-text-primary);
                        font-size: var(--font-size-base);
                    ">
                        <option value="">Select status</option>
                        <option value="Active">Active</option>
                        <option value="Paused">Paused</option>
                        <option value="Completed">Completed</option>
                    </select>
                </div>

                <div>
                    <label style="display: block; color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-medium);">
                        Context (1-2 lines) *
                    </label>
                    <textarea id="context" required rows="2" style="
                        width: 100%;
                        padding: var(--spacing-sm);
                        background: rgba(0, 0, 0, 0.3);
                        border: 1px solid rgba(157, 143, 184, 0.3);
                        border-radius: var(--radius-sm);
                        color: var(--color-text-primary);
                        font-size: var(--font-size-base);
                        resize: vertical;
                    " placeholder="Brief description of what this build is about"></textarea>
                </div>

                <div>
                    <label style="display: block; color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-medium);">
                        Highlights (one per line) *
                    </label>
                    <textarea id="highlights" required rows="4" style="
                        width: 100%;
                        padding: var(--spacing-sm);
                        background: rgba(0, 0, 0, 0.3);
                        border: 1px solid rgba(157, 143, 184, 0.3);
                        border-radius: var(--radius-sm);
                        color: var(--color-text-primary);
                        font-size: var(--font-size-base);
                        resize: vertical;
                    " placeholder="Data-driven architecture&#10;Manual updates for full control&#10;Progressive complexity revelation"></textarea>
                </div>

                <div>
                    <label style="display: block; color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-medium);">
                        Repository URL (optional)
                    </label>
                    <input type="url" id="repo" style="
                        width: 100%;
                        padding: var(--spacing-sm);
                        background: rgba(0, 0, 0, 0.3);
                        border: 1px solid rgba(157, 143, 184, 0.3);
                        border-radius: var(--radius-sm);
                        color: var(--color-text-primary);
                        font-size: var(--font-size-base);
                    " placeholder="https://github.com/username/repo">
                </div>

                <div>
                    <label style="display: block; color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-medium);">
                        Live URL (optional)
                    </label>
                    <input type="url" id="link" style="
                        width: 100%;
                        padding: var(--spacing-sm);
                        background: rgba(0, 0, 0, 0.3);
                        border: 1px solid rgba(157, 143, 184, 0.3);
                        border-radius: var(--radius-sm);
                        color: var(--color-text-primary);
                        font-size: var(--font-size-base);
                    " placeholder="https://example.com">
                </div>
            </div>
        `;
  }

  /**
   * Get Hackathon form HTML
   */
  getHackathonFormHTML() {
    const currentYear = new Date().getFullYear();
    return `
            <div style="display: flex; flex-direction: column; gap: var(--spacing-md);">
                <div>
                    <label style="display: block; color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-medium);">
                        Project Title *
                    </label>
                    <input type="text" id="title" required style="
                        width: 100%;
                        padding: var(--spacing-sm);
                        background: rgba(0, 0, 0, 0.3);
                        border: 1px solid rgba(157, 143, 184, 0.3);
                        border-radius: var(--radius-sm);
                        color: var(--color-text-primary);
                        font-size: var(--font-size-base);
                    " placeholder="e.g., Safer Strays">
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--spacing-md);">
                    <div>
                        <label style="display: block; color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-medium);">
                            Year *
                        </label>
                        <input type="number" id="year" required min="2020" max="${currentYear + 1}" value="${currentYear}" style="
                            width: 100%;
                            padding: var(--spacing-sm);
                            background: rgba(0, 0, 0, 0.3);
                            border: 1px solid rgba(157, 143, 184, 0.3);
                            border-radius: var(--radius-sm);
                            color: var(--color-text-primary);
                            font-size: var(--font-size-base);
                        ">
                    </div>

                    <div>
                        <label style="display: block; color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-medium);">
                            Status *
                        </label>
                        <select id="status" required style="
                            width: 100%;
                            padding: var(--spacing-sm);
                            background: rgba(0, 0, 0, 0.3);
                            border: 1px solid rgba(157, 143, 184, 0.3);
                            border-radius: var(--radius-sm);
                            color: var(--color-text-primary);
                            font-size: var(--font-size-base);
                        ">
                            <option value="">Select status</option>
                            <option value="Submitted">Submitted</option>
                            <option value="Shortlisted">Shortlisted</option>
                            <option value="Winner">Winner</option>
                            <option value="Prototype">Prototype</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label style="display: block; color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-medium);">
                        Context (hackathon name + brief) *
                    </label>
                    <textarea id="context" required rows="2" style="
                        width: 100%;
                        padding: var(--spacing-sm);
                        background: rgba(0, 0, 0, 0.3);
                        border: 1px solid rgba(157, 143, 184, 0.3);
                        border-radius: var(--radius-sm);
                        color: var(--color-text-primary);
                        font-size: var(--font-size-base);
                        resize: vertical;
                    " placeholder="e.g., Code 4 Compassion hackathon — addressing stray animal emergency response gaps"></textarea>
                </div>

                <div>
                    <label style="display: block; color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-medium);">
                        Highlights (one per line) *
                    </label>
                    <textarea id="highlights" required rows="4" style="
                        width: 100%;
                        padding: var(--spacing-sm);
                        background: rgba(0, 0, 0, 0.3);
                        border: 1px solid rgba(157, 143, 184, 0.3);
                        border-radius: var(--radius-sm);
                        color: var(--color-text-primary);
                        font-size: var(--font-size-base);
                        resize: vertical;
                    " placeholder="User reporting flow for stray animal sightings&#10;Structured data capture&#10;AI-assisted extraction"></textarea>
                </div>

                <div>
                    <label style="display: block; color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-medium);">
                        Repository URL (optional)
                    </label>
                    <input type="url" id="repo" style="
                        width: 100%;
                        padding: var(--spacing-sm);
                        background: rgba(0, 0, 0, 0.3);
                        border: 1px solid rgba(157, 143, 184, 0.3);
                        border-radius: var(--radius-sm);
                        color: var(--color-text-primary);
                        font-size: var(--font-size-base);
                    " placeholder="https://github.com/username/repo">
                </div>

                <div>
                    <label style="display: block; color: var(--color-text-secondary); margin-bottom: var(--spacing-xs); font-weight: var(--font-weight-medium);">
                        Demo URL (optional)
                    </label>
                    <input type="url" id="link" style="
                        width: 100%;
                        padding: var(--spacing-sm);
                        background: rgba(0, 0, 0, 0.3);
                        border: 1px solid rgba(157, 143, 184, 0.3);
                        border-radius: var(--radius-sm);
                        color: var(--color-text-primary);
                        font-size: var(--font-size-base);
                    " placeholder="https://demo.example.com">
                </div>
            </div>
        `;
  }

  /**
   * Add entry to lab (primary action)
   */
  addToLab() {
    const form = this.entryModal.querySelector('#entry-form');
    const title = form.querySelector('#title').value.trim();
    const status = form.querySelector('#status').value;
    const context = form.querySelector('#context').value.trim();
    const highlightsText = form.querySelector('#highlights').value.trim();
    const repo = form.querySelector('#repo').value.trim();
    const link = form.querySelector('#link').value.trim();

    // Validation
    if (!title || !status || !context || !highlightsText) {
      alert('Please fill in all required fields (marked with *)');
      return;
    }

    // Generate ID from title (kebab-case)
    const id = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-')
      .replace(/^-+|-+$/g, '');

    // Parse highlights into array
    const highlights = highlightsText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);

    // Get year for hackathons
    const year = this.currentEntryType === 'hackathon'
      ? parseInt(form.querySelector('#year').value)
      : new Date().getFullYear();

    // Build object
    const entry = {
      id: id,
      type: this.currentEntryType,
      title: title,
      year: year,
      status: status,
      context: context,
      highlights: highlights,
      repo: repo || null,
      link: link || null
    };

    // Store entry for developer view
    this.currentEntry = entry;

    // Save to localStorage
    const success = this.addDraftEntry(entry);

    if (success) {
      // Update UI
      this.render();
      this.updateClearDraftsButton();

      // Close modal
      this.hideEntryFormModal();
    }
  }

  /**
   * Toggle developer view of generated object
   */
  toggleDeveloperView() {
    const devView = this.entryModal.querySelector('#developer-view');
    const toggleLink = this.entryModal.querySelector('#toggle-dev-view');

    if (devView.style.display === 'none') {
      // Generate current entry if form is filled
      const entry = this.generateCodeForView();
      if (entry) {
        this.currentEntry = entry;
        const code = JSON.stringify(entry, null, 2)
          .replace(/"([^"]+)":/g, '$1:')
          .replace(/: null/g, ': null');

        const generatedCode = this.entryModal.querySelector('#generated-code');
        generatedCode.textContent = code;

        devView.style.display = 'block';
        toggleLink.textContent = '▼ Hide generated object';
      } else {
        alert('Please fill in all required fields first');
      }
    } else {
      // Hide developer view
      devView.style.display = 'none';
      toggleLink.textContent = '▶ View generated object';
    }
  }

  /**
   * Generate code from form data (for developer view)
   */
  generateCodeForView() {
    const form = this.entryModal.querySelector('#entry-form');
    const title = form.querySelector('#title')?.value.trim();
    const status = form.querySelector('#status')?.value;
    const context = form.querySelector('#context')?.value.trim();
    const highlightsText = form.querySelector('#highlights')?.value.trim();
    const repo = form.querySelector('#repo')?.value.trim();
    const link = form.querySelector('#link')?.value.trim();

    // Validation
    if (!title || !status || !context || !highlightsText) {
      return null;
    }

    // Generate ID from title (kebab-case)
    const id = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/--+/g, '-')
      .replace(/^-+|-+$/g, '');

    // Parse highlights into array
    const highlights = highlightsText
      .split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);

    // Get year for hackathons
    const year = this.currentEntryType === 'hackathon'
      ? parseInt(form.querySelector('#year').value)
      : new Date().getFullYear();

    // Build object
    const entry = {
      id: id,
      type: this.currentEntryType,
      title: title,
      year: year,
      status: status,
      context: context,
      highlights: highlights,
      repo: repo || null,
      link: link || null
    };

    return entry;
  }

  /**
   * Save current entry to local drafts
   */
  saveToLocalDrafts() {
    if (!this.currentEntry) {
      alert('Please generate code first');
      return;
    }

    const success = this.addDraftEntry(this.currentEntry);

    if (success) {
      // Update UI
      this.render();
      this.updateClearDraftsButton();

      // Show success message
      const saveBtn = this.entryModal.querySelector('#save-to-drafts-btn');
      const originalText = saveBtn.innerHTML;
      saveBtn.innerHTML = '✓ Saved to Local Drafts';
      saveBtn.style.background = '#10b981';

      setTimeout(() => {
        saveBtn.innerHTML = originalText;
        saveBtn.style.background = 'var(--color-accent-primary)';
      }, 2000);

      // Close modal after short delay
      setTimeout(() => {
        this.hideEntryFormModal();
      }, 2500);
    }
  }

  /**
   * Reset form
   */
  resetForm() {
    // Reset type selection
    const typeRadios = this.entryModal.querySelectorAll('input[name="entry-type"]');
    typeRadios.forEach(radio => {
      radio.checked = false;
    });

    // Reset label styles
    this.entryModal.querySelectorAll('.type-option').forEach(label => {
      label.style.borderColor = 'rgba(157, 143, 184, 0.2)';
      label.style.background = 'rgba(157, 143, 184, 0.05)';
    });

    // Hide form and developer view
    this.entryModal.querySelector('#entry-form-container').style.display = 'none';
    const devView = this.entryModal.querySelector('#developer-view');
    if (devView) {
      devView.style.display = 'none';
      const toggleLink = this.entryModal.querySelector('#toggle-dev-view');
      if (toggleLink) {
        toggleLink.textContent = '▶ View generated object';
      }
    }

    // Clear form
    const form = this.entryModal.querySelector('#entry-form');
    form.innerHTML = '';

    // Reset current type and entry
    this.currentEntryType = null;
    this.currentEntry = null;
  }

  /**
   * Set active filter
   */
  setFilter(filter) {
    this.currentFilter = filter;

    // Update button states
    this.filterButtons.forEach(btn => {
      if (btn.dataset.filter === filter) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Re-render
    this.render();
  }

  /**
   * Get filtered entries
   */
  getFilteredEntries() {
    if (this.currentFilter === 'all') {
      return this.allEntries;
    }
    return this.allEntries.filter(entry => entry.type === this.currentFilter);
  }

  /**
   * Render lab items based on current filter
   */
  render() {
    const items = this.getFilteredEntries();

    if (items.length === 0) {
      this.labContainer.innerHTML = '<p style="text-align: center; color: var(--color-text-muted);">No items in this category yet.</p>';
      return;
    }

    const html = items.map(item => this.createLabCard(item)).join('');
    this.labContainer.innerHTML = html;
  }

  /**
   * Create a lab item card
   */
  createLabCard(item) {
    const typeLabels = {
      'active': '🧪 Active Build',
      'hackathon': '⚡ Hackathon'
    };

    const typeLabel = typeLabels[item.type];

    // Draft badge
    const draftBadge = item.isDraft ? `
      <span style="
        padding: 4px 12px;
        background: rgba(245, 158, 11, 0.15);
        color: #f59e0b;
        border-radius: var(--radius-sm);
        font-size: var(--font-size-xs);
        font-weight: var(--font-weight-semibold);
      ">📝 Local Draft</span>
    ` : '';

    // Remove button for drafts
    const removeButton = item.isDraft ? `
      <button 
        onclick="window.labRenderer.removeDraftEntry('${item.id}')"
        style="
          padding: 4px 12px;
          background: rgba(239, 68, 68, 0.1);
          color: #ef4444;
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: var(--radius-sm);
          font-size: var(--font-size-xs);
          cursor: pointer;
          transition: all 0.2s ease;
        "
        onmouseover="this.style.background='rgba(239, 68, 68, 0.2)'"
        onmouseout="this.style.background='rgba(239, 68, 68, 0.1)'"
      >Remove</button>
    ` : '';

    const linksHtml = (item.repo || item.link) ? `
      <div style="margin-top: var(--spacing-md); display: flex; gap: var(--spacing-sm); flex-wrap: wrap;">
        ${item.repo ? `<a href="${item.repo}" target="_blank" rel="noopener noreferrer" style="
          display: inline-flex;
          align-items: center;
          gap: var(--spacing-xs);
          padding: var(--spacing-sm) var(--spacing-md);
          background: rgba(157, 143, 184, 0.1);
          border: 1px solid rgba(157, 143, 184, 0.2);
          border-radius: var(--radius-sm);
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
          text-decoration: none;
          transition: all var(--transition-base);
        ">GitHub →</a>` : ''}
        ${item.link ? `<a href="${item.link}" target="_blank" rel="noopener noreferrer" style="
          display: inline-flex;
          align-items: center;
          gap: var(--spacing-xs);
          padding: var(--spacing-sm) var(--spacing-md);
          background: rgba(157, 143, 184, 0.1);
          border: 1px solid rgba(157, 143, 184, 0.2);
          border-radius: var(--radius-sm);
          color: var(--color-text-secondary);
          font-size: var(--font-size-sm);
          text-decoration: none;
          transition: all var(--transition-base);
        ">Live Demo →</a>` : ''}
      </div>
    ` : '';

    return `
      <div style="
        background: linear-gradient(135deg, rgba(20, 20, 35, 0.6), rgba(30, 30, 50, 0.5));
        border: 1px solid ${item.isDraft ? 'rgba(245, 158, 11, 0.3)' : 'rgba(157, 143, 184, 0.15)'};
        border-radius: var(--radius-lg);
        padding: var(--spacing-xl);
        margin-bottom: var(--spacing-lg);
      ">
        <!-- Header -->
        <div style="margin-bottom: var(--spacing-md);">
          <div style="display: flex; gap: var(--spacing-xs); align-items: center; flex-wrap: wrap; margin-bottom: var(--spacing-sm); justify-content: space-between;">
            <div style="display: flex; gap: var(--spacing-xs); align-items: center; flex-wrap: wrap;">
              <span style="
                padding: 4px 12px;
                background: rgba(157, 143, 184, 0.1);
                color: var(--color-text-muted);
                border-radius: var(--radius-sm);
                font-size: var(--font-size-xs);
              ">${typeLabel}</span>
              <span style="
                padding: 4px 12px;
                background: rgba(157, 143, 184, 0.1);
                color: var(--color-text-muted);
                border-radius: var(--radius-sm);
                font-size: var(--font-size-xs);
              ">${item.year}</span>
              <span style="
                padding: 4px 12px;
                background: rgba(16, 185, 129, 0.15);
                color: #10b981;
                border-radius: var(--radius-sm);
                font-size: var(--font-size-xs);
                font-weight: var(--font-weight-semibold);
              ">${item.status}</span>
              ${draftBadge}
            </div>
            ${removeButton}
          </div>
          <h3 style="
            font-size: var(--font-size-2xl);
            color: var(--color-text-primary);
            margin-bottom: var(--spacing-sm);
          ">${item.title}</h3>
          <p style="
            color: var(--color-text-secondary);
            line-height: var(--line-height-relaxed);
          ">${item.context}</p>
        </div>

        <!-- Highlights -->
        <div style="
          background: rgba(0, 0, 0, 0.2);
          border-left: 2px solid rgba(157, 143, 184, 0.3);
          padding: var(--spacing-md);
          border-radius: var(--radius-sm);
        ">
          <p style="
            color: var(--color-text-secondary);
            margin-bottom: var(--spacing-sm);
            font-weight: var(--font-weight-semibold);
            font-size: var(--font-size-sm);
          ">Key Highlights:</p>
          <ul style="
            color: var(--color-text-secondary);
            padding-left: var(--spacing-lg);
            margin: 0;
            line-height: var(--line-height-relaxed);
          ">
            ${item.highlights.map(point => `<li style="margin-bottom: var(--spacing-xs);">${point}</li>`).join('')}
          </ul>
        </div>

        ${linksHtml}
      </div>
    `;
  }
}

// Initialize when DOM is ready
// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  const renderer = new LabRenderer();
  renderer.init();

  // Expose globally for remove button onclick handlers
  window.labRenderer = renderer;
});
