// 設定
const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRsLsJ3BOVN91pmojXO1EjXjy0snIOPRtVLJBcCOxOd9N-Qlsvy7gVQOrbGK4NSAsW3Kvrr3yaTzv-E/pub?output=csv";

// フォールバックデータ（スプレッドシートにアクセスできない時用）
const FALLBACK_DATA = [
    {
        id: '1',
        title: 'サンプルプロジェクト1',
        overview: 'これはサンプルのプロジェクトです。実際のデータが表示されるとここに説明が表示されます。',
        category: 'Web開発',
        date: '2024-01-15',
        tech: 'React,TypeScript',
        link: 'https://example.com',
        status: '完了'
    },
    {
        id: '2', 
        title: 'サンプルプロジェクト2',
        overview: '現在進行中のプロジェクトです。詳細情報はスプレッドシートから自動的に取得されます。',
        category: 'モバイル',
        date: '2024-02-20',
        tech: 'React Native,Firebase',
        link: '',
        status: '進行中'
    }
];

// ページ読み込み時に実行
document.addEventListener('DOMContentLoaded', function() {
    console.log('🐝 BEE Log 初期化開始');
    fetchLogs();
    
    // 更新ボタン
    document.getElementById('refreshBtn').addEventListener('click', function() {
        this.style.transform = 'rotate(360deg)';
        fetchLogs();
        setTimeout(() => {
            this.style.transform = 'rotate(0deg)';
        }, 500);
    });
});

// ログを取得
async function fetchLogs() {
    const loadingEl = document.getElementById('loading');
    const errorEl = document.getElementById('error');
    const logsEl = document.getElementById('logs');
    
    // UIを初期状態に
    loadingEl.classList.remove('hidden');
    errorEl.classList.add('hidden');
    logsEl.innerHTML = '';
    
    try {
        console.log('📊 スプレッドシートからデータ取得中...');
        
        const response = await fetch(SHEET_CSV_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const csvText = await response.text();
        console.log('📋 CSVデータ受信:', csvText.length, '文字');
        
        if (csvText.length === 0) {
            throw new Error('CSVデータが空です');
        }
        
        const logs = parseCSV(csvText);
        console.log('✅ ログ取得成功:', logs.length, '件');
        
        displayLogs(logs);
        updateLastUpdateTime();
        
    } catch (error) {
        console.error('❌ エラー:', error);
        console.log('🔄 フォールバックデータを表示します');
        
        displayLogs(FALLBACK_DATA);
        showError('スプレッドシートにアクセスできませんでした。サンプルデータを表示しています。');
        updateLastUpdateTime();
    } finally {
        loadingEl.classList.add('hidden');
    }
}

// CSVを解析
function parseCSV(text) {
    const lines = text.trim().split('\n');
    const headers = lines[0].split(',').map(h => h.trim().replace(/^"|"$/g, ''));
    
    return lines.slice(1).map((line, i) => {
        const values = [];
        let current = '';
        let inQuotes = false;
        
        for (const char of line) {
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                values.push(current.trim());
                current = '';
            } else {
                current += char;
            }
        }
        values.push(current.trim());

        const row = {};
        headers.forEach((h, idx) => {
            row[h] = values[idx] || '';
        });

        return {
            id: `row-${i}`,
            title: row['タイトル'] || '',
            overview: row['概要'] || '',
            category: row['カテゴリ'] || '',
            date: row['日付'] || '',
            tech: row['技術'] || '',
            link: row['リンク'] || '',
            status: row['ステータス'] || '',
        };
    });
}

// ログを表示
function displayLogs(logs) {
    const logsEl = document.getElementById('logs');
    
    if (logs.length === 0) {
        logsEl.innerHTML = '<div class="no-data">📭 データがありません</div>';
        return;
    }
    
    logsEl.innerHTML = logs.map(log => `
        <div class="log-card">
            <div class="log-header">
                <span class="category-tag">${escapeHtml(log.category || '未分類')}</span>
                <span class="log-date">${escapeHtml(log.date || '日付不明')}</span>
            </div>
            
            <h3 class="log-title">${escapeHtml(log.title || '無題')}</h3>
            <p class="log-description">${escapeHtml(log.overview || '説明なし')}</p>
            
            ${log.tech ? `
                <div class="tech-tags">
                    ${log.tech.split(',').map(tech => `
                        <span class="tech-tag">${escapeHtml(tech.trim())}</span>
                    `).join('')}
                </div>
            ` : ''}
            
            <div class="log-footer">
                <span class="status-badge status-${getStatusClass(log.status)}">
                    ${escapeHtml(log.status || '未設定')}
                </span>
                
                ${log.link ? `
                    <a href="${escapeHtml(log.link)}" target="_blank" rel="noopener noreferrer" class="log-link">
                        詳細 →
                    </a>
                ` : ''}
            </div>
        </div>
    `).join('');
}

// エスケープ処理
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ステータスクラス取得
function getStatusClass(status) {
    if (status === '完了') return 'completed';
    if (status === '進行中') return 'in-progress';
    return 'planning';
}

// エラー表示
function showError(message) {
    const errorEl = document.getElementById('error');
    const errorMessageEl = document.getElementById('errorMessage');
    
    errorMessageEl.textContent = message;
    errorEl.classList.remove('hidden');
}

// 最終更新時刻更新
function updateLastUpdateTime() {
    const now = new Date();
    const timeStr = now.toLocaleString('ja-JP', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    document.getElementById('lastUpdate').textContent = timeStr;
}

// 定期的に更新（5分ごと）
setInterval(fetchLogs, 5 * 60 * 1000);