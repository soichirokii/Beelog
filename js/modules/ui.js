/**
 * UI Manager
 * UIのレンダリングと更新
 */

export class UIManager {
  constructor() {
    this.appContainer = document.getElementById('app');
  }

  renderHomePage(activities) {
    const featuredActivities = activities.filter(a => a.featured);
    const categories = this.getCategories();
    
    this.appContainer.innerHTML = `
      <div class="home-page">
        <!-- ヒーローセクション -->
        <section class="hero">
          <div class="container">
            <div class="hero-badge">世界中の学生に、平等な機会を</div>
            <h1 class="hero-title">あなたの可能性を広げる<br>新しい機会を見つけよう</h1>
            <p class="hero-subtitle">様々なコンテスト、インターンシップ、ボランティア活動を一括検索</p>
            
            <div class="hero-search">
              <input type="text" class="hero-search-input" placeholder="キーワードで検索..." id="main-search">
              <button class="hero-search-button" onclick="window.beeLogApp.showSearch()">
                <i class="fas fa-search"></i> 検索
              </button>
            </div>
            
            <div class="hero-tags">
              ${this.renderPopularTags()}
            </div>
          </div>
        </section>

        <!-- カテゴリーセクション -->
        <section class="section">
          <div class="container">
            <h2 class="section-title">カテゴリーから探す</h2>
            <div class="category-grid">
              ${categories.map(cat => this.renderCategoryCard(cat)).join('')}
            </div>
          </div>
        </section>

        <!-- 注目の活動 -->
        <section class="section">
          <div class="container">
            <h2 class="section-title">注目の活動</h2>
            <div class="activity-grid">
              ${featuredActivities.slice(0, 6).map(activity => this.renderActivityCard(activity)).join('')}
            </div>
            <div class="text-center mt-8">
              <button class="btn btn-primary" onclick="window.beeLogApp.showSearch()">
                もっと見る <i class="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </section>
      </div>
    `;

    // イベントリスナーの設定
    this.setupHomeEventListeners();
  }

  renderSearchPage(activities) {
    this.appContainer.innerHTML = `
      <div class="search-page">
        <div class="container">
          <div class="search-layout">
            <!-- サイドバー -->
            <aside class="search-sidebar">
              <div class="filter-panel">
                <h3>フィルター</h3>
                
                <div class="filter-group">
                  <label>カテゴリー</label>
                  <select id="filter-category" class="filter-select">
                    <option value="">すべて</option>
                    <option value="contest">コンテスト</option>
                    <option value="internship">インターンシップ</option>
                    <option value="volunteer">ボランティア</option>
                    <option value="study_abroad">留学</option>
                    <option value="research">研究</option>
                    <option value="startup">起業</option>
                  </select>
                </div>

                <div class="filter-group">
                  <label>対象学年</label>
                  <select id="filter-grade" class="filter-select">
                    <option value="">すべて</option>
                    <option value="高校生">高校生</option>
                    <option value="大学生">大学生</option>
                    <option value="大学院生">大学院生</option>
                    <option value="全学年">全学年</option>
                  </select>
                </div>

                <div class="filter-group">
                  <label>開催形式</label>
                  <select id="filter-format" class="filter-select">
                    <option value="">すべて</option>
                    <option value="オンライン">オンライン</option>
                    <option value="対面">対面</option>
                    <option value="ハイブリッド">ハイブリッド</option>
                  </select>
                </div>

                <div class="filter-group">
                  <label>
                    <input type="checkbox" id="filter-free" class="filter-checkbox">
                    無料のみ
                  </label>
                </div>
              </div>
            </aside>

            <!-- メインコンテンツ -->
            <main class="search-main">
              <div class="search-header">
                <div class="search-info">
                  <h2>検索結果</h2>
                  <p class="search-count">${activities.length}件の活動が見つかりました</p>
                </div>
                <div class="sort-buttons">
                  <button id="sort-deadline" class="sort-button active">締切順</button>
                  <button id="sort-newest" class="sort-button">新着順</button>
                </div>
              </div>

              <div class="activity-grid">
                ${activities.map(activity => this.renderActivityCard(activity)).join('')}
              </div>

              ${activities.length === 0 ? this.renderEmptyState() : ''}
            </main>
          </div>
        </div>
      </div>
    `;
  }

  renderActivityCard(activity) {
    const daysLeft = this.calculateDaysLeft(activity.deadline);
    const urgencyClass = this.getUrgencyClass(daysLeft);
    const categoryColor = this.getCategoryColor(activity.category);

    return `
      <div class="activity-card" onclick="window.beeLogApp.showActivityDetail(${activity.id})">
        ${activity.featured ? '<span class="badge badge-featured">FEATURED</span>' : ''}
        
        <div class="activity-header">
          <div class="activity-badges">
            <span class="badge badge-category" style="background-color: ${categoryColor}">
              ${this.getCategoryName(activity.category)}
            </span>
            ${activity.fee === '無料' ? '<span class="badge badge-free">無料</span>' : ''}
            ${activity.format === 'オンライン' ? '<span class="badge badge-online">オンライン</span>' : ''}
          </div>
        </div>

        <h3 class="activity-title">${activity.title}</h3>
        <p class="activity-organizer">${activity.organizer}</p>
        <p class="activity-description">${activity.description}</p>
        
        <div class="activity-tags">
          ${activity.tags.split(',').slice(0, 3).map(tag => 
            `<span class="activity-tag">${tag.trim()}</span>`
          ).join('')}
        </div>

        <div class="activity-footer">
          <div class="activity-deadline">
            <i class="far fa-calendar"></i>
            ${activity.deadline ? this.formatDate(activity.deadline) : '未定'}
          </div>
          ${daysLeft !== null ? `
            <span class="days-left days-left-${urgencyClass}">
              残り${daysLeft}日
            </span>
          ` : ''}
        </div>
      </div>
    `;
  }

  renderCategoryCard(category) {
    return `
      <div class="category-card" data-category="${category.id}" onclick="window.beeLogApp.searchByCategory('${category.id}')">
        <div class="category-icon">${category.icon}</div>
        <h3 class="category-name">${category.name}</h3>
        <p class="category-count">${category.count}件</p>
      </div>
    `;
  }

  renderPopularTags() {
    const tags = ['AI', 'ビジネス', 'プログラミング', 'デザイン', '留学', '研究'];
    return tags.map(tag => 
      `<span class="hero-tag category-tag" data-category="" onclick="window.beeLogApp.searchManager.updateSearch('${tag}'); window.beeLogApp.showSearch();">${tag}</span>`
    ).join('');
  }

  renderEmptyState() {
    return `
      <div class="empty-state">
        <i class="fas fa-search fa-3x text-gray-400"></i>
        <h3 class="text-xl font-semibold text-gray-600 mt-4">該当する活動が見つかりませんでした</h3>
        <p class="text-gray-500">検索条件を変更してみてください</p>
      </div>
    `;
  }

  setupHomeEventListeners() {
    const searchInput = document.getElementById('main-search');
    if (searchInput) {
      searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          window.beeLogApp.searchManager.updateSearch(e.target.value);
          window.beeLogApp.showSearch();
        }
      });
    }
  }

  // ユーティリティメソッド
  getCategories() {
    return [
      { id: 'contest', name: 'コンテスト', icon: '🏆', count: 45 },
      { id: 'internship', name: 'インターンシップ', icon: '💼', count: 32 },
      { id: 'volunteer', name: 'ボランティア', icon: '🤝', count: 28 },
      { id: 'study_abroad', name: '留学', icon: '✈️', count: 15 },
      { id: 'research', name: '研究', icon: '🔬', count: 22 },
      { id: 'startup', name: '起業', icon: '🚀', count: 18 }
    ];
  }

  getCategoryName(categoryId) {
    const categories = {
      contest: 'コンテスト',
      internship: 'インターンシップ',
      volunteer: 'ボランティア',
      study_abroad: '留学',
      research: '研究',
      startup: '起業'
    };
    return categories[categoryId] || categoryId;
  }

  getCategoryColor(categoryId) {
    const colors = {
      contest: '#EF4444',
      internship: '#3B82F6',
      volunteer: '#10B981',
      study_abroad: '#8B5CF6',
      research: '#F59E0B',
      startup: '#EC4899'
    };
    return colors[categoryId] || '#6B7280';
  }

  calculateDaysLeft(deadline) {
    if (!deadline) return null;
    
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays >= 0 ? diffDays : null;
  }

  getUrgencyClass(daysLeft) {
    if (daysLeft === null) return '';
    if (daysLeft <= 7) return 'urgent';
    if (daysLeft <= 30) return 'warning';
    return 'safe';
  }

  formatDate(dateString) {
    const date = new Date(dateString);
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
  }
}