/**
 * BEE Log - Main Application
 * メインアプリケーションのエントリーポイント
 */

// モジュールのインポート（ES6モジュール形式）
import { DataManager } from './modules/data.js';
import { UIManager } from './modules/ui.js';
import { SearchManager } from './modules/search.js';
import { FilterManager } from './modules/filter.js';
import { ModalManager } from './modules/modal.js';

class App {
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
      // データの読み込み
      await this.loadData();
      
      // UIの初期化
      this.setupEventListeners();
      this.renderHome();
      
      console.log('BEE Log アプリケーションが初期化されました');
    } catch (error) {
      console.error('アプリケーションの初期化に失敗しました:', error);
    }
  }

  async loadData() {
    this.activities = await this.dataManager.loadActivities();
    this.filteredActivities = [...this.activities];
  }

  setupEventListeners() {
    // ナビゲーション
    document.getElementById('nav-home')?.addEventListener('click', () => this.showHome());
    document.getElementById('nav-search')?.addEventListener('click', () => this.showSearch());
    
    // 検索
    document.getElementById('search-input')?.addEventListener('input', (e) => {
      this.searchManager.updateSearch(e.target.value);
      this.applyFilters();
    });
    
    // フィルター
    document.getElementById('filter-category')?.addEventListener('change', () => this.applyFilters());
    document.getElementById('filter-grade')?.addEventListener('change', () => this.applyFilters());
    document.getElementById('filter-format')?.addEventListener('change', () => this.applyFilters());
    document.getElementById('filter-free')?.addEventListener('change', () => this.applyFilters());
    
    // ソート
    document.getElementById('sort-deadline')?.addEventListener('click', () => this.sortBy('deadline'));
    document.getElementById('sort-newest')?.addEventListener('click', () => this.sortBy('newest'));
    
    // カテゴリータグ
    document.querySelectorAll('.category-tag').forEach(tag => {
      tag.addEventListener('click', () => {
        const category = tag.dataset.category;
        this.searchByCategory(category);
      });
    });
  }

  renderHome() {
    this.currentView = 'home';
    this.uiManager.renderHomePage(this.activities);
  }

  renderSearch() {
    this.currentView = 'search';
    this.uiManager.renderSearchPage(this.filteredActivities);
  }

  showHome() {
    this.renderHome();
    this.updateActiveNav('home');
  }

  showSearch() {
    this.renderSearch();
    this.updateActiveNav('search');
  }

  updateActiveNav(view) {
    document.querySelectorAll('.navbar-link').forEach(link => {
      link.classList.remove('active');
    });
    document.getElementById(`nav-${view}`)?.classList.add('active');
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

  searchByCategory(category) {
    document.getElementById('search-input').value = '';
    document.getElementById('filter-category').value = category;
    this.showSearch();
    this.applyFilters();
  }

  // 活動の詳細を表示
  showActivityDetail(activityId) {
    const activity = this.activities.find(a => a.id === activityId);
    if (activity) {
      this.modalManager.showActivityModal(activity);
    }
  }
}

// アプリケーションの初期化
document.addEventListener('DOMContentLoaded', () => {
  window.beeLogApp = new App();
});