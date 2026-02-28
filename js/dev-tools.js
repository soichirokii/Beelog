/**
 * BEE Log - Design Development Tools
 * デザイン開発を効率化するツール群
 */

class DesignDevTools {
  constructor() {
    this.isDevMode = this.detectDevMode();
    this.init();
  }

  init() {
    if (this.isDevMode) {
      this.setupDevTools();
      console.log('🎨 BEE Log Design Dev Tools activated!');
    }
  }

  detectDevMode() {
    // URLパラメータやlocalStorageで開発モードを検出
    return window.location.search.includes('dev=true') || 
           localStorage.getItem('beeLogDevMode') === 'true';
  }

  setupDevTools() {
    // デザインインスペクター
    this.addDesignInspector();
    
    // カラーピッカー
    this.addColorPicker();
    
    // レイアウトグリッド
    this.addLayoutGrid();
    
    // リアルタイムCSSエディタ
    this.addLiveCSSEditor();
  }

  // デザインインスペクター
  addDesignInspector() {
    const inspector = document.createElement('div');
    inspector.id = 'design-inspector';
    inspector.innerHTML = `
      <div class="design-inspector-panel">
        <h3>🎨 Design Inspector</h3>
        <div class="inspector-content">
          <div class="color-info">
            <label>Primary Color:</label>
            <input type="color" id="primary-color-picker" value="#6366F1">
            <span id="primary-color-value">#6366F1</span>
          </div>
          
          <div class="typography-info">
            <label>Font Family:</label>
            <select id="font-family-selector">
              <option value="'Noto Sans JP', sans-serif">Noto Sans JP</option>
              <option value="'Inter', sans-serif">Inter</option>
              <option value="'Helvetica Neue', sans-serif">Helvetica</option>
              <option value="'Arial', sans-serif">Arial</option>
            </select>
          </div>
          
          <div class="spacing-info">
            <label>Base Spacing:</label>
            <input type="range" id="spacing-slider" min="0.5" max="2" step="0.1" value="1">
            <span id="spacing-value">1.0</span>
          </div>
        </div>
        
        <div class="inspector-actions">
          <button id="export-design" class="btn btn-primary">Export Design</button>
          <button id="reset-design" class="btn btn-secondary">Reset</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(inspector);
    this.setupInspectorEvents();
  }

  setupInspectorEvents() {
    // カラーピッカー
    const colorPicker = document.getElementById('primary-color-picker');
    colorPicker.addEventListener('change', (e) => {
      this.updatePrimaryColor(e.target.value);
      document.getElementById('primary-color-value').textContent = e.target.value;
    });

    // フォントセレクター
    const fontSelector = document.getElementById('font-family-selector');
    fontSelector.addEventListener('change', (e) => {
      this.updateFontFamily(e.target.value);
    });

    // スペーシングスライダー
    const spacingSlider = document.getElementById('spacing-slider');
    spacingSlider.addEventListener('input', (e) => {
      this.updateSpacing(parseFloat(e.target.value));
      document.getElementById('spacing-value').textContent = e.target.value;
    });

    // エクスポートボタン
    document.getElementById('export-design')?.addEventListener('click', () => {
      this.exportDesign();
    });

    // リセットボタン
    document.getElementById('reset-design')?.addEventListener('click', () => {
      this.resetDesign();
    });
  }

  // プライマリカラーの更新
  updatePrimaryColor(color) {
    document.documentElement.style.setProperty('--color-primary', color);
    
    // グラデーションも更新
    const gradient = `linear-gradient(135deg, ${color} 0%, ${this.adjustBrightness(color, -20)} 100%)`;
    document.documentElement.style.setProperty('--color-primary-gradient', gradient);
    
    // 影も更新
    document.documentElement.style.setProperty('--shadow-purple', `0 4px 15px ${color}40`);
  }

  // フォントファミリーの更新
  updateFontFamily(fontFamily) {
    document.body.style.fontFamily = fontFamily;
    localStorage.setItem('beeLogFontFamily', fontFamily);
  }

  // スペーシングの更新
  updateSpacing(factor) {
    const baseSpacing = {
      xs: '0.25rem',
      sm: '0.5rem',
      md: '1rem',
      lg: '1.5rem',
      xl: '2rem'
    };

    Object.entries(baseSpacing).forEach(([key, value]) => {
      const newValue = `calc(${value} * ${factor})`;
      document.documentElement.style.setProperty(`--spacing-${key}`, newValue);
    });
  }

  // デザインのエクスポート
  exportDesign() {
    const currentDesign = {
      colors: {
        primary: document.documentElement.style.getPropertyValue('--color-primary') || '#6366F1',
        background: document.documentElement.style.getPropertyValue('--color-background') || '#F8F9FE'
      },
      typography: {
        fontFamily: document.body.style.fontFamily || "'Noto Sans JP', sans-serif"
      },
      spacing: {
        factor: localStorage.getItem('beeLogSpacingFactor') || '1.0'
      },
      timestamp: new Date().toISOString()
    };

    const dataStr = JSON.stringify(currentDesign, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `bee-log-design-${Date.now()}.json`;
    link.click();
  }

  // デザインのリセット
  resetDesign() {
    localStorage.removeItem('beeLogFontFamily');
    localStorage.removeItem('beeLogSpacingFactor');
    
    // ページをリロード
    location.reload();
  }

  // 明るさ調整ヘルパー
  adjustBrightness(hex, percent) {
    const num = parseInt(hex.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
      (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
      (B < 255 ? B < 1 ? 0 : B : 255)).toString(16).slice(1);
  }

  // カラーピッカー
  addColorPicker() {
    const style = document.createElement('style');
    style.textContent = `
      .design-inspector-panel {
        position: fixed;
        top: 20px;
        right: 20px;
        width: 300px;
        background: white;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        padding: 20px;
        z-index: 10000;
        font-family: 'Inter', sans-serif;
        font-size: 14px;
      }
      
      .design-inspector-panel h3 {
        margin: 0 0 15px 0;
        font-size: 16px;
        color: #333;
      }
      
      .inspector-content > div {
        margin-bottom: 15px;
        display: flex;
        align-items: center;
        gap: 10px;
      }
      
      .inspector-content label {
        min-width: 100px;
        font-weight: 500;
        color: #555;
      }
      
      .inspector-actions {
        display: flex;
        gap: 10px;
        margin-top: 20px;
        padding-top: 15px;
        border-top: 1px solid #eee;
      }
      
      .btn {
        padding: 8px 16px;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        font-size: 12px;
        font-weight: 500;
        transition: all 0.2s;
      }
      
      .btn-primary {
        background: #6366F1;
        color: white;
      }
      
      .btn-secondary {
        background: #f0f0f0;
        color: #333;
      }
      
      .btn:hover {
        transform: translateY(-1px);
      }
      
      input[type="color"] {
        width: 40px;
        height: 30px;
        border: none;
        border-radius: 4px;
        cursor: pointer;
      }
      
      input[type="range"] {
        flex: 1;
        margin: 0 10px;
      }
      
      select {
        flex: 1;
        padding: 6px;
        border: 1px solid #ddd;
        border-radius: 4px;
        font-size: 12px;
      }
    `;
    document.head.appendChild(style);
  }

  // レイアウトグリッド
  addLayoutGrid() {
    const grid = document.createElement('div');
    grid.id = 'layout-grid';
    grid.innerHTML = `
      <div class="grid-overlay" style="
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-image: 
          linear-gradient(rgba(255,0,0,0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255,0,0,0.1) 1px, transparent 1px);
        background-size: 20px 20px;
        pointer-events: none;
        z-index: 9999;
        display: none;
      "></div>
    `;
    
    document.body.appendChild(grid);
    
    // Ctrl+Gでグリッド表示切替
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.key === 'g') {
        e.preventDefault();
        const overlay = document.querySelector('.grid-overlay');
        overlay.style.display = overlay.style.display === 'none' ? 'block' : 'none';
      }
    });
  }

  // ライブCSSエディタ
  addLiveCSSEditor() {
    const editor = document.createElement('div');
    editor.id = 'live-css-editor';
    editor.innerHTML = `
      <div class="css-editor-panel" style="
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 400px;
        background: #1e1e1e;
        color: #d4d4d4;
        border-radius: 8px;
        padding: 15px;
        z-index: 10001;
        font-family: 'Consolas', 'Monaco', monospace;
        font-size: 12px;
        display: none;
      ">
        <h4 style="margin: 0 0 10px 0; color: #fff;">📝 Live CSS Editor</h4>
        <textarea id="css-editor" style="
          width: 100%;
          height: 150px;
          background: #252526;
          color: #d4d4d4;
          border: 1px solid #3e3e3e;
          border-radius: 4px;
          padding: 10px;
          font-family: inherit;
          font-size: 11px;
          resize: vertical;
        " placeholder="/* ここにCSSを記述 */
.navbar {
  background: #your-color;
}"></textarea>
        <div style="margin-top: 10px; text-align: right;">
          <button id="apply-css" class="btn btn-primary">Apply</button>
          <button id="clear-css" class="btn btn-secondary">Clear</button>
        </div>
      </div>
    `;
    
    document.body.appendChild(editor);
    
    // Ctrl+Eでエディタ表示切替
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.key === 'e') {
        e.preventDefault();
        const panel = document.querySelector('.css-editor-panel');
        panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
      }
    });
    
    // CSS適用ボタン
    document.getElementById('apply-css')?.addEventListener('click', () => {
      const cssText = document.getElementById('css-editor').value;
      this.applyCustomCSS(cssText);
    });
    
    // クリアボタン
    document.getElementById('clear-css')?.addEventListener('click', () => {
      document.getElementById('css-editor').value = '';
      this.removeCustomCSS();
    });
  }

  applyCustomCSS(cssText) {
    let styleEl = document.getElementById('custom-css');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'custom-css';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = cssText;
  }

  removeCustomCSS() {
    const styleEl = document.getElementById('custom-css');
    if (styleEl) {
      styleEl.remove();
    }
  }
}

// 開発モードで有効化
if (window.location.hostname === 'localhost' || window.location.search.includes('dev=true')) {
  window.DesignDevTools = new DesignDevTools();
}