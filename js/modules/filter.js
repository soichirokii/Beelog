/**
 * Filter Manager
 * フィルターとソート機能の管理
 */

export class FilterManager {
  constructor() {
    this.currentSort = 'deadline';
  }

  filterActivities(activities, filters) {
    let filtered = [...activities];

    // 検索フィルター
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filtered = filtered.filter(activity => {
        const searchIn = [
          activity.title,
          activity.organizer,
          activity.description,
          activity.tags,
          activity.category
        ].join(' ').toLowerCase();
        return searchIn.includes(searchTerm);
      });
    }

    // カテゴリフィルター
    if (filters.category) {
      filtered = filtered.filter(activity => activity.category === filters.category);
    }

    // 学年フィルター
    if (filters.grade) {
      filtered = filtered.filter(activity => 
        activity.grade.includes(filters.grade) || activity.grade === '全学年'
      );
    }

    // 形式フィルター
    if (filters.format) {
      filtered = filtered.filter(activity => activity.format === filters.format);
    }

    // 無料フィルター
    if (filters.freeOnly) {
      filtered = filtered.filter(activity => activity.fee === '無料');
    }

    return this.sortActivities(filtered, this.currentSort);
  }

  sortActivities(activities, sortType) {
    this.currentSort = sortType;
    
    const sorted = [...activities];

    switch (sortType) {
      case 'deadline':
        sorted.sort((a, b) => {
          if (!a.deadline) return 1;
          if (!b.deadline) return -1;
          return new Date(a.deadline) - new Date(b.deadline);
        });
        break;
      
      case 'newest':
        sorted.sort((a, b) => {
          const dateA = new Date(a.created_at || a.deadline || '2024-01-01');
          const dateB = new Date(b.created_at || b.deadline || '2024-01-01');
          return dateB - dateA;
        });
        break;
      
      case 'popular':
        // 人気順（featuredを優先）
        sorted.sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return 0;
        });
        break;
    }

    return sorted;
  }

  getCurrentSort() {
    return this.currentSort;
  }
}