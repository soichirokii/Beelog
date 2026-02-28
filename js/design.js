/**
 * BEE Log - Design System Manager
 * デザイン設定を管理し、動的に適用する
 */

class DesignManager {
  constructor() {
    this.config = null;
    this.init();
  }

  async init() {
    await this.loadConfig();
    this.applyDesign();
  }

  async loadConfig() {
    try {
      const response = await fetch('config/design.json');
      this.config = await response.json();
    } catch (error) {
      console.warn('デザイン設定ファイルの読み込みに失敗しました:', error);
      this.config = this.getDefaultConfig();
    }
  }

  getDefaultConfig() {
    return {
      colors: {
        primary: '#6366F1',
        background: '#F8F9FE',
        surface: '#FFFFFF',
        text: {
          primary: '#1F2937',
          secondary: '#6B7280'
        }
      },
      typography: {
        fontFamily: "'Noto Sans JP', sans-serif"
      }
    };
  }

  applyDesign() {
    this.applyColors();
    this.applyTypography();
    this.applyAnimations();
  }

  applyColors() {
    const root = document.documentElement;
    const colors = this.config.colors;

    // 基本色
    root.style.setProperty('--color-primary', colors.primary);
    root.style.setProperty('--color-background', colors.background);
    root.style.setProperty('--color-surface', colors.surface);
    root.style.setProperty('--color-text-primary', colors.text.primary);
    root.style.setProperty('--color-text-secondary', colors.text.secondary);

    // カテゴリ色
    if (colors.category) {
      Object.entries(colors.category).forEach(([key, value]) => {
        root.style.setProperty(`--color-${key}`, value);
      });
    }

    // ステータス色
    if (colors.status) {
      Object.entries(colors.status).forEach(([key, value]) => {
        root.style.setProperty(`--color-${key}`, value);
      });
    }
  }

  applyTypography() {
    const root = document.documentElement;
    const typography = this.config.typography;

    if (typography.fontFamily) {
      document.body.style.fontFamily = typography.fontFamily;
    }

    if (typography.fontSize) {
      Object.entries(typography.fontSize).forEach(([key, value]) => {
        root.style.setProperty(`--font-size-${key}`, value);
      });
    }
  }

  applyAnimations() {
    const root = document.documentElement;
    const animations = this.config.animations;

    if (animations.duration) {
      root.style.setProperty('--transition-duration', animations.duration);
    }

    if (animations.timing) {
      root.style.setProperty('--transition-timing', animations.timing);
    }
  }

  // デザイン設定を更新する（AIデザインからの更新用）
  updateDesign(newConfig) {
    this.config = { ...this.config, ...newConfig };
    this.applyDesign();
    
    // カスタムイベントを発火
    window.dispatchEvent(new CustomEvent('designUpdated', { detail: this.config }));
  }

  // 現在のデザイン設定を取得
  getCurrentConfig() {
    return this.config;
  }
}

// グローバルインスタンス
window.DesignManager = new DesignManager();