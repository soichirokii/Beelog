// データ管理

// デザイン設定
const designConfig = {
  colors: {
    primary: {
      light: '#667eea',
      dark: '#764ba2',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    categories: {
      'コンテスト・大会': {
        light: '#FFE0E0',
        dark: '#FF8E8E',
        accent: '#FF6B6B',
        icon: '🏆'
      },
      'インターンシップ': {
        light: '#E0F7F6',
        dark: '#6EDDD4',
        accent: '#4ECDC4',
        icon: '💼'
      },
      'ボランティア': {
        light: '#E0F3F7',
        dark: '#65C7E1',
        accent: '#45B7D1',
        icon: '🤝'
      },
      '留学・海外プログラム': {
        light: '#E8F5EE',
        dark: '#A6DEB4',
        accent: '#96CEB4',
        icon: '✈️'
      },
      '研究・論文': {
        light: '#FFF9E6',
        dark: '#FFEAA7',
        accent: '#FFEAA7',
        icon: '🔬'
      },
      '起業・ビジネス系': {
        light: '#F5E6F5',
        dark: '#DDA0DD',
        accent: '#DDA0DD',
        icon: '🚀'
      }
    }
  },
  typography: {
    fontFamily: "'Noto Sans JP', sans-serif",
    sizes: {
      hero: '2.5rem',
      section: '2rem',
      card: '1.2rem',
      body: '14px',
      small: '12px'
    }
  }
};

// サンプルデータ
const sampleData = {
  hero: {
    badge: "世界中の学生に、平等な機会を",
    title: "あなたの可能性を広げる<span class='highlight'>課外活動</span>が、ここに。",
    subtitle: "世界中の素晴らしい課外活動を発見して、あなたの未来を切り開こう"
  },
  
  tags: [
    { name: '英語', color: '#667eea' },
    { name: 'プログラミング', color: '#764ba2' },
    { name: '留学', color: '#4ECDC4' },
    { name: 'インターン', color: '#45B7D1' },
    { name: 'ボランティア', color: '#96CEB4' }
  ],
  
  categories: [
    {
      name: 'コンテスト・大会',
      icon: '🏆',
      count: 24,
      color: designConfig.colors.categories['コンテスト・大会']
    },
    {
      name: 'インターンシップ',
      icon: '💼',
      count: 18,
      color: designConfig.colors.categories['インターンシップ']
    },
    {
      name: 'ボランティア',
      icon: '🤝',
      count: 32,
      color: designConfig.colors.categories['ボランティア']
    },
    {
      name: '留学・海外プログラム',
      icon: '✈️',
      count: 15,
      color: designConfig.colors.categories['留学・海外プログラム']
    },
    {
      name: '研究・論文',
      icon: '🔬',
      count: 21,
      color: designConfig.colors.categories['研究・論文']
    },
    {
      name: '起業・ビジネス系',
      icon: '🚀',
      count: 12,
      color: designConfig.colors.categories['起業・ビジネス系']
    }
  ],
  
  activities: [
    {
      title: "グローバル学生英語スピーチコンテスト",
      organizer: "国際交流協会",
      category: "コンテスト・大会",
      description: "世界中の学生が参加する英語スピーチコンテスト。優勝者はアメリカでの研修旅行が得られるチャンス！",
      tags: ["英語", "スピーチ", "国際", "学生"],
      deadline: "2026-03-20",
      grade: "全学年",
      format: "オンライン",
      location: "Zoom",
      fee: "無料",
      featured: true,
      status: "open",
      link: "https://example.com/apply1"
    },
    {
      title: "AI・機械学習インターンシッププログラム",
      organizer: "Tech株式会社",
      category: "インターンシップ",
      description: "実践的なAIプロジェクトに参加できる有料インターンシップ。プロのエンジニアから直接指導を受けられます。",
      tags: ["AI", "機械学習", "インターン", "プログラミング"],
      deadline: "2026-03-15",
      grade: "2-4年生",
      format: "ハイブリッド",
      location: "東京・オンライン",
      fee: "有料",
      featured: true,
      status: "open",
      link: "https://example.com/apply2"
    },
    {
      title: "環境保護ボランティアinカンボジア",
      organizer: "国際ボランティア協会",
      category: "ボランティア",
      description: "カンボジアで行う環境保護活動。現地の人々と一緒に自然保護活動を行います。",
      tags: ["ボランティア", "環境", "海外", "社会貢献"],
      deadline: "2026-03-10",
      grade: "全学年",
      format: "対面",
      location: "カンボジア",
      fee: "有料",
      featured: false,
      status: "open",
      link: "https://example.com/apply3"
    }
  ],
  
  filters: {
    categories: ['すべて', 'コンテスト・大会', 'インターンシップ', 'ボランティア', '留学・海外プログラム', '研究・論文', '起業・ビジネス系'],
    grades: ['すべて', '1年生', '2年生', '3年生', '4年生', '全学年'],
    formats: ['すべて', '対面', 'オンライン', 'ハイブリッド']
  }
};

// ユーティリティ関数
const utils = {
  // 日数計算
  calculateDaysLeft(deadline) {
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffTime = deadlineDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  },
  
  // 緊急度レベル
  getUrgencyLevel(daysLeft) {
    if (daysLeft <= 3) return 'urgent';
    if (daysLeft <= 7) return 'warning';
    return 'safe';
  },
  
  // 日付フォーマット
  formatDate(date) {
    const d = new Date(date);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  },
  
  // ランダムなID生成
  generateId() {
    return Math.random().toString(36).substr(2, 9);
  }
};

// エクスポート
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { designConfig, sampleData, utils };
}