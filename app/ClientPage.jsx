'use client';

import { useState, useEffect } from 'react';

export default function ClientPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [debug, setDebug] = useState(null);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      setError(null);
      setDebug(null);
      
      console.log('=== クライアント：APIリクエスト開始 ===');
      
      const response = await fetch('/api/logs', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
        cache: 'no-store'
      });

      console.log('クライアント：レスポンスステータス:', response.status);
      console.log('クライアント：レスポンスヘッダー:', Object.fromEntries(response.headers.entries()));

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      console.log('クライアント：受信データ:', data);
      
      if (!data.success && !data.logs) {
        throw new Error(data.error || 'Failed to fetch logs');
      }

      setLogs(data.logs);
      setDebug(data.debug || null);
      
      console.log('クライアント：ログ数:', data.logs?.length);
      console.log('クライアント：データソース:', data.debug?.source);
      
    } catch (error) {
      console.error('クライアント：エラー:', error);
      setError(error instanceof Error ? error.message : 'Failed to fetch logs');
    } finally {
      setLoading(false);
    }
  };

  const handleRefresh = () => {
    console.log('=== クライアント：手動更新 ===');
    fetchLogs();
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mb-4"></div>
          <p className="text-gray-600">読み込み中...</p>
          <p className="text-sm text-gray-500 mt-2">/api/logs からデータ取得中</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
          <h2 className="text-red-800 font-semibold mb-2">エラー</h2>
          <p className="text-red-700 mb-4">{error}</p>
          <button
            onClick={handleRefresh}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
          >
            リトライ
          </button>
        </div>
        
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <h3 className="text-yellow-800 font-semibold mb-2">デバッグ情報</h3>
          <p className="text-yellow-700 text-sm">
            ブラウザの開発者ツール（F12）→ Consoleタブで詳細なログを確認できます
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">BEE Log</h1>
        <div className="flex items-center gap-4">
          {debug && (
            <div className="text-sm text-gray-600">
              データソース: <span className="font-medium">{debug.source}</span>
              {debug.source === 'fallback' && (
                <span className="ml-2 text-yellow-600">⚠️ フォールバックデータ使用中</span>
              )}
            </div>
          )}
          <button
            onClick={handleRefresh}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            更新
          </button>
        </div>
      </div>
      
      {debug?.source === 'fallback' && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <h3 className="text-yellow-800 font-semibold mb-2">注意</h3>
          <p className="text-yellow-700 text-sm">
            現在、Googleスプレッドシートからデータを取得できないため、デモデータを表示しています。
            これはAPIが正しく動作していることを示すものです。
          </p>
        </div>
      )}
      
      {logs.length === 0 ? (
        <div className="text-center">
          <p className="text-gray-600 mb-4">ログが見つかりません</p>
          <button
            onClick={handleRefresh}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            再試行
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {logs.map((log) => (
            <div key={log.id} className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-3">
                <span className="inline-block px-3 py-1 text-sm font-medium text-blue-800 bg-blue-100 rounded-full">
                  {log.category || '未分類'}
                </span>
                <span className="text-sm text-gray-500">{log.date || '日付不明'}</span>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{log.title || '無題'}</h3>
              <p className="text-gray-600 mb-4 line-clamp-3">{log.overview || '概要なし'}</p>
              
              {log.tech && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {log.tech.split(',').map((tech, index) => (
                    <span key={index} className="inline-block px-2 py-1 text-xs font-medium text-gray-700 bg-gray-100 rounded">
                      {tech.trim()}
                    </span>
                  ))}
                </div>
              )}
              
              <div className="flex justify-between items-center">
                <span className={`inline-block px-2 py-1 text-xs font-medium rounded ${
                  log.status === '完了' ? 'bg-green-100 text-green-800' :
                  log.status === '進行中' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-gray-100 text-gray-800'
                }`}>
                  {log.status || '未設定'}
                </span>
                
                {log.link && (
                  <a
                    href={log.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    詳細 →
                  </a>
                )}
              </div>
              
              {log.id.startsWith('debug-') && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <span className="inline-block px-2 py-1 text-xs font-medium text-purple-800 bg-purple-100 rounded">
                    🐛 デバッグデータ
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      
      <div className="mt-12 bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">デバッグ情報</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-600">ログ数: <span className="font-medium">{logs.length}</span></p>
            {debug && (
              <>
                <p className="text-gray-600">データソース: <span className="font-medium">{debug.source}</span></p>
                {debug.timestamp && (
                  <p className="text-gray-600">最終更新: <span className="font-medium">{new Date(debug.timestamp).toLocaleString('ja-JP')}</span></p>
                )}
              </>
            )}
          </div>
          <div>
            <p className="text-gray-600">APIエンドポイント: <span className="font-medium">/api/logs</span></p>
            <p className="text-gray-600">ステータス: <span className="font-medium text-green-600">動作中</span></p>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            開発者ツール（F12）→ Consoleタブで詳細なログを確認できます
          </p>
        </div>
      </div>
    </div>
  );
}