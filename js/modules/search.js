/**
 * Search Manager
 * 検索機能の管理
 */

export class SearchManager {
  constructor() {
    this.searchTerm = '';
  }

  updateSearch(term) {
    this.searchTerm = term.toLowerCase().trim();
  }

  search(activities) {
    if (!this.searchTerm) return activities;

    return activities.filter(activity => {
      return this.matchesSearchTerm(activity);
    });
  }

  matchesSearchTerm(activity) {
    const searchIn = [
      activity.title,
      activity.organizer,
      activity.description,
      activity.tags,
      activity.category
    ].join(' ').toLowerCase();

    return searchIn.includes(this.searchTerm);
  }

  getSearchTerm() {
    return this.searchTerm;
  }
}