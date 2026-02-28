import { NextResponse } from 'next/server';

const SHEET_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRsLsJ3BOVN91pmojXO1EjXjy0snIOPRtVLJBcCOxOd9N-Qlsvy7gVQOrbGK4NSAsW3Kvrr3yaTzv-E/pub?output=csv";

// デバッグ用：フォールバックデータ
const FALLBACK_DATA = [
  {
    id: 'debug-1',
    title: 'デバッグ用データ1',
    overview: 'これはAPIが動作していることを確認するためのデバッグデータです',
    category: 'デバッグ',
    date: '2026-02-25',
    tech: 'Next.js, TypeScript',
    link: '',
    status: '動作中'
  },
  {
    id: 'debug-2',
    title: 'デバッグ用データ2',
    overview: 'Googleスプレッドシートにアクセスできない場合のフォールバックデータです',
    category: 'デバッグ',
    date: '2026-02-25',
    tech: 'API, デバッグ',
    link: '',
    status: 'テスト中'
  }
];

function parseCSV(text: string) {
  console.log('=== CSV解析開始 ===');
  console.log('CSVテキスト長さ:', text.length);
  
  try {
    const lines = text.trim().split("\n");
    console.log('行数:', lines.length);
    
    if (lines.length === 0) {
      throw new Error('CSVデータが空です');
    }
    
    const headers = lines[0].split(",").map(h => h.trim().replace(/^"|"$/g, ""));
    console.log('ヘッダー:', headers);
    
    const result = lines.slice(1).map((line, i) => {
      console.log(`処理中の行 ${i}:`, line.substring(0, 100) + '...');
      
      const values = [];
      let current = "";
      let inQuotes = false;
      
      for (const char of line) {
        if (char === '"') {
          inQuotes = !inQuotes;
        } else if (char === "," && !inQuotes) {
          values.push(current.trim());
          current = "";
        } else {
          current += char;
        }
      }
      values.push(current.trim());
      
      console.log(`行 ${i} の値:`, values);

      const row: any = {};
      headers.forEach((h, idx) => {
        row[h] = values[idx] || "";
      });
      
      return {
        id: `row-${i}`,
        title: row["タイトル"] || "",
        overview: row["概要"] || "",
        category: row["カテゴリ"] || "",
        date: row["日付"] || "",
        tech: row["技術"] || "",
        link: row["リンク"] || "",
        status: row["ステータス"] || "",
      };
    });
    
    console.log('=== CSV解析完了 ===');
    return result;
  } catch (error) {
    console.error('CSV解析エラー:', error);
    throw error;
  }
}

export async function GET() {
  console.log('=== APIリクエスト開始 ===');
  console.log('URL:', SHEET_CSV_URL);
  
  try {
    // まずGoogleスプレッドシートにアクセスを試みる
    console.log('Googleスプレッドシートにアクセス中...');
    
    const response = await fetch(SHEET_CSV_URL, {
      method: 'GET',
      headers: {
        'Accept': 'text/csv',
        'User-Agent': 'Mozilla/5.0 (compatible; BEE-log/1.0)'
      },
      cache: 'no-store',
      signal: AbortSignal.timeout(30000)
    });

    console.log('レスポンスステータス:', response.status);
    console.log('レスポンスヘッダー:', Object.fromEntries(response.headers.entries()));

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const csvText = await response.text();
    console.log('CSVデータ受信長さ:', csvText.length);
    
    if (csvText.length === 0) {
      throw new Error('CSVデータが空です');
    }

    const logs = parseCSV(csvText);
    console.log('ログエントリ数:', logs.length);

    return NextResponse.json({
      success: true,
      logs,
      count: logs.length,
      debug: {
        source: 'spreadsheet',
        timestamp: new Date().toISOString(),
        csvLength: csvText.length
      }
    }, {
      headers: {
        'Cache-Control': 'no-store, must-revalidate',
        'Pragma': 'no-cache'
      }
    });

  } catch (error) {
    console.error('=== スプレッドシートアクセスエラー ===');
    console.error('エラー詳細:', error);
    console.error('エラーメッセージ:', error instanceof Error ? error.message : 'Unknown error');
    
    // エラー時はフォールバックデータを返す
    console.log('フォールバックデータを返却します');
    
    return NextResponse.json({
      success: true, // フォールバック成功として扱う
      logs: FALLBACK_DATA,
      count: FALLBACK_DATA.length,
      debug: {
        source: 'fallback',
        error: error instanceof Error ? error.message : 'Unknown error',
        timestamp: new Date().toISOString()
      }
    }, {
      headers: {
        'Cache-Control': 'no-store, must-revalidate',
        'Pragma': 'no-cache'
      }
    });
  }
}