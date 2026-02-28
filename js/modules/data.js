/**
 * Data Manager
 * データの読み込みと管理
 */

export class DataManager {
  constructor() {
    this.dataUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRsLsJ3BOVN91pmojXO1EjXjy0snIOPRtVLJBcCOxOd9N-Qlsvy7gVQOrbGK4NSAsW3Kvrr3yaTzv-E/pub?output=csv';
    this.activities = [];
  }

  async loadActivities() {
    try {
      const response = await fetch(this.dataUrl);
      const csvText = await response.text();
      this.activities = this.parseCSV(csvText);
      return this.activities;
    } catch (error) {
      console.error('データの読み込みに失敗しました:', error);
      return this.getSampleData();
    }
  }

  parseCSV(csvText) {
    const lines = csvText.split('\n');
    const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
    const activities = [];

    for (let i = 1; i < lines.length; i++) {
      const values = this.parseCSVLine(lines[i]);
      if (values.length >= headers.length) {
        const activity = {};
        headers.forEach((header, index) => {
          activity[header] = values[index]?.replace(/"/g, '').trim() || '';
        });
        
        // データの正規化
        activity.id = i;
        activity.deadline = activity.deadline || '';
        activity.featured = activity.featured === 'true' || activity.featured === 'TRUE';
        activity.urgent = this.isUrgent(activity.deadline);
        
        activities.push(activity);
      }
    }

    return activities;
  }

  parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      
      if (char === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (char === ',' && !inQuotes) {
        result.push(current);
        current = '';
      } else {
        current += char;
      }
    }
    
    result.push(current);
    return result;
  }

  isUrgent(deadline) {
    if (!deadline) return false;
    
    const deadlineDate = new Date(deadline);
    const today = new Date();
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays <= 7;
  }

  getSampleData() {
    return [
      {
        id: 1,
        title: "グローバルビジネスコンテスト2024",
        organizer: "国際ビジネス協会",
        category: "contest",
        description: "学生向けのビジネスプランコンテスト。優勝者は実際に事業化される可能性があります。",
        tags: "ビジネス,起業,プレゼン",
        deadline: "2024-12-31",
        grade: "大学生",
        format: "対面",
        location: "東京",
        fee: "無料",
        featured: true,
        urgent: false
      },
      {
        id: 2,
        title: "AI・データサイエンスインターンシップ",
        organizer: "テック株式会社",
        category: "internship",
        description: "AIやデータサイエンスの実践的なインターンシッププログラム。",
        tags: "AI,データサイエンス,プログラミング",
        deadline: "2024-11-15",
        grade: "大学生,大学院生",
        format: "オンライン",
        location: "全国",
        fee: "無料",
        featured: false,
        urgent: true
      }
    ];
  }
}