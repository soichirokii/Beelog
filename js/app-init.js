/**
 * BEE Log - Application Initializer
 * アプリケーションの初期化と起動
 */

import { DataManager } from './modules/data.js';
import { UIManager } from './modules/ui.js';
import { SearchManager } from './modules/search.js';
import { FilterManager } from './modules/filter.js';
import { ModalManager } from './modules/modal.js';

class BeeLogApp {
  constructor() {
    this.dataManager = new DataManager();
    this.uiManager = new UIManager();
    this.searchManager = new SearchManager();
    this.filterManager = new FilterManager();
    this.modalManager = new ModalManager();
    
    this.currentView = 'home';
    this.activities = [];
    this.filteredActivities = [];
    
    this.init();
  }

  async init() {
    try {
      console.log('BEE Log 初期化開始...');
      
      // データの読み込み
      await this.loadData();
      
      // UIの初期化
      this.setupEventListeners();
      this.renderHome();
      
      console.log('BEE Log 初期化完了');
    } catch (error) {
      console.error('初期化エラー:', error);
      this.showError('アプリケーションの初期化に失敗しました');
    }
  }

  async loadData() {
    try {
      // ローディング表示
      this.showLoading();
      
      this.activities = await this.dataManager.loadActivities();
      this.filteredActivities = [...this.activities];
      
      // ローディング非表示
      this.hideLoading();
    } catch (error) {
      console.error('データ読み込みエラー:', error);
      this.hideLoading();
      this.activities = this.dataManager.getSampleData();
      this.filteredActivities = [...this.activities];
    }
  }

  setupEventListeners() {
    // ナビゲーション
    document.getElementById('nav-home')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.showHome();
    });
    
    document.getElementById('nav-search')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.showSearch();
    });
    
    // 検索ボタン
    document.getElementById('search-button')?.addEventListener('click', () => {
      this.showSearch();
    });
  }

  showLoading() {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="app-loading">
        <div class="loading-spinner"></div>
        <p>読み込み中...</p>
      </div>
    `;
  }

  hideLoading() {
    const loading = document.querySelector('.app-loading');
    if (loading) {
      loading.remove();
    }
  }

  showError(message) {
    const app = document.getElementById('app');
    app.innerHTML = `
      <div class="error-container">
        <i class="fas fa-exclamation-triangle fa-3x text-red-500"></i>
        <h2>エラーが発生しました</h2>
        <p>${message}</p>
        <button class="btn btn-primary" onclick="location.reload()">再読み込み</button>
      </div>
    `;
  }

  renderHome() {
    this.currentView = 'home';
    this.uiManager.renderHomePage(this.activities);
    this.updateActiveNav('home');
  }

  renderSearch() {
    this.currentView = 'search';
    this.uiManager.renderSearchPage(this.filteredActivities);
    this.updateActiveNav('search');
  }

  showHome() {
    this.renderHome();
  }

  showSearch() {
    this.renderSearch();
  }

  updateActiveNav(view) {
    document.querySelectorAll('.navbar-link').forEach(link => {
      link.classList.remove('active');
    });
    document.getElementById(`nav-${view}`)?.classList.add('active');
  }

  // グローバルメソッド（HTMLから呼ばれる）
  showActivityDetail(activityId) {
    const activity = this.activities.find(a => a.id === activityId);
    if (activity) {
      this.modalManager.showActivityModal(activity);
    }
  }

  searchByCategory(category) {
    this.showSearch();
    // カテゴリフィルターを適用
    setTimeout(() => {
      const categorySelect = document.getElementById('filter-category');
      if (categorySelect) {
        categorySelect.value = category;
        this.applyFilters();
      }
    }, 100);
  }

  applyFilters() {
    const searchTerm = document.getElementById('search-input')?.value || '';
    const category = document.getElementById('filter-category')?.value;
    const grade = document.getElementById('filter-grade')?.value;
    const format = document.getElementById('filter-format')?.value;
    const freeOnly = document.getElementById('filter-free')?.checked;

    this.filteredActivities = this.filterManager.filterActivities(this.activities, {
      search: searchTerm,
      category,
      grade,
      format,
      freeOnly
    });

    if (this.currentView === 'search') {
      this.renderSearch();
    }
  }

  sortBy(sortType) {
    this.filteredActivities = this.filterManager.sortActivities(this.filteredActivities, sortType);
    
    // ソートボタンの更新
    document.querySelectorAll('.sort-button').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`sort-${sortType}`)?.classList.add('active');
    
    if (this.currentView === 'search') {
      this.renderSearch();
    }
  }
}

// グローバル変数として公開
window.BeeLogApp = null;

// 初期化関数
export default function initApp() {
  window.BeeLogApp = new BeeLogApp();
  
  // グローバルメソッドを公開
  window.beeLogApp = {
    showActivityDetail: (id) => window.BeeLogApp.showActivityDetail(id),
    searchByCategory: (category) => window.BeeLogApp.searchByCategory(category),
    applyFilters: () => window.BeeLogApp.applyFilters(),
    sortBy: (sortType) => window.BeeLogApp.sortBy(sortType)
  };
}