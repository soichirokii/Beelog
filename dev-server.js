/**
 * BEE Log - Local Development Server
 * ローカル開発用の簡易サーバー
 * 
 * 使用方法:
 * node dev-server.js
 * 
 * または
 * npm run dev
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = process.env.PORT || 3000;
const HOST = 'localhost';

// MIMEタイプの定義
const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

// サーバーの作成
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url);
  let pathname = parsedUrl.pathname;
  
  // デフォルトドキュメント
  if (pathname === '/') {
    pathname = '/index.html';
  }
  
  // ファイルパスの構築
  const filePath = path.join(__dirname, pathname);
  
  // ファイルの存在確認
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      // 404エラー
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end(`
        <!DOCTYPE html>
        <html>
        <head>
          <title>404 - File Not Found</title>
          <style>
            body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
            h1 { color: #666; }
            p { color: #999; }
          </style>
        </head>
        <body>
          <h1>404 - File Not Found</h1>
          <p>The requested file ${pathname} was not found.</p>
        </body>
        </html>
      `);
      return;
    }
    
    // ファイルを読み込んで送信
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Internal Server Error');
        return;
      }
      
      // MIMEタイプの決定
      const ext = path.extname(filePath).toLowerCase();
      const contentType = mimeTypes[ext] || 'application/octet-stream';
      
      // CORSヘッダーを追加（開発用）
      res.writeHead(200, {
        'Content-Type': contentType,
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      });
      
      res.end(data);
    });
  });
});

// サーバーの起動
server.listen(PORT, HOST, () => {
  console.log(`
🚀 BEE Log Development Server
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📡 Server running at: http://${HOST}:${PORT}
📁 Serving files from: ${__dirname}

🎨 Development Tools:
   • Add ?dev=true to URL for design tools
   • Ctrl+G: Toggle layout grid
   • Ctrl+E: Toggle CSS editor

📝 Available URLs:
   • http://${HOST}:${PORT}/ - Main application
   • http://${HOST}:${PORT}/?dev=true - With dev tools

🔧 To stop the server: Ctrl+C
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
  `);
});

// エラーハンドリング
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Try a different port.`);
    process.exit(1);
  } else {
    console.error('Server error:', err);
  }
});

// グレースフルシャットダウン
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down development server...');
  server.close(() => {
    console.log('✅ Server stopped.');
    process.exit(0);
  });
});