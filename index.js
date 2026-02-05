const express = require('express');
const app = express();

app.use(express.json());

// じゃんけんの手
const HANDS = ['グー', 'チョキ', 'パー'];
const HAND_EMOJI = {
  'グー': '✊',
  'チョキ': '✌️',
  'パー': '✋'
};

// スコア管理用（メモリ内）
const scores = {};

// 勝敗判定
function judge(userHand, botHand) {
  if (userHand === botHand) return '引き分け';
  
  const winPatterns = {
    'グー': 'チョキ',
    'チョキ': 'パー',
    'パー': 'グー'
  };
  
  return winPatterns[userHand] === botHand ? 'あなたの勝ち！🎉' : 'あなたの負け...😢';
}

// Outgoing Webhook エンドポイント
app.post('/janken', (req, res) => {
  console.log('Received request:', req.body);
  
  const { text, userId = 'default', userName = 'Player' } = req.body;
  
  // スコア初期化
  if (!scores[userId]) {
    scores[userId] = { win: 0, lose: 0, draw: 0, name: userName };
  }
  
  // コマンドチェック
  if (!text || text.trim() === '') {
    return res.json({
      text: '🎮 **じゃんけんゲーム！**\n\n「グー」「チョキ」「パー」のいずれかを送信してください。\n\n例: `!じゃんけん グー`'
    });
  }
  
  const userHand = text.trim();
  
  // 有効な手かチェック
  if (!HANDS.includes(userHand)) {
    return res.json({
      text: '❌ 「グー」「チョキ」「パー」のいずれかを送信してください。'
    });
  }
  
  // Botの手をランダムに選択
  const botHand = HANDS[Math.floor(Math.random() * HANDS.length)];
  
  // 勝敗判定
  const result = judge(userHand, botHand);
  
  // スコア更新
  if (result.includes('勝ち')) scores[userId].win++;
  else if (result.includes('負け')) scores[userId].lose++;
  else scores[userId].draw++;
  
  const userScore = scores[userId];
  
  // 結果を返す
  const response = {
    text: `**じゃんけん結果**\n\n` +
          `👤 あなた: ${HAND_EMOJI[userHand]} ${userHand}\n` +
          `🤖 Bot: ${HAND_EMOJI[botHand]} ${botHand}\n\n` +
          `📊 結果: **${result}**\n\n` +
          `**${userName} の成績**\n` +
          `✅ 勝ち: ${userScore.win} | ❌ 負け: ${userScore.lose} | 🤝 引き分け: ${userScore.draw}\n` +
          `📈 勝率: ${userScore.win + userScore.lose + userScore.draw > 0 ? 
            ((userScore.win / (userScore.win + userScore.lose + userScore.draw)) * 100).toFixed(1) : 0}%`
  };
  
  console.log('Sending response:', response);
  res.json(response);
});

// ランキング表示エンドポイント
app.post('/janken-ranking', (req, res) => {
  const ranking = Object.values(scores)
    .sort((a, b) => b.win - a.win)
    .slice(0, 10);
  
  if (ranking.length === 0) {
    return res.json({
      text: '📊 **ランキング**\n\nまだプレイヤーがいません。'
    });
  }
  
  let rankingText = '🏆 **じゃんけんランキング TOP 10**\n\n';
  ranking.forEach((player, index) => {
    const totalGames = player.win + player.lose + player.draw;
    const winRate = totalGames > 0 ? ((player.win / totalGames) * 100).toFixed(1) : 0;
    rankingText += `${index + 1}. ${player.name}: ${player.win}勝 (勝率${winRate}%)\n`;
  });
  
  res.json({ text: rankingText });
});

// テスト用エンドポイント（ブラウザでアクセス可能）
app.get('/test', (req, res) => {
  res.send(`
    <html>
      <head>
        <meta charset="UTF-8">
        <title>じゃんけんBot テスト</title>
        <style>
          body { font-family: sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; }
          button { font-size: 24px; padding: 20px 40px; margin: 10px; cursor: pointer; }
          #result { margin-top: 30px; padding: 20px; background: #f0f0f0; border-radius: 8px; white-space: pre-wrap; }
        </style>
      </head>
      <body>
        <h1>🎮 じゃんけんBot テスト</h1>
        <p>ボタンをクリックしてじゃんけん！</p>
        <button onclick="play('グー')">✊ グー</button>
        <button onclick="play('チョキ')">✌️ チョキ</button>
        <button onclick="play('パー')">✋ パー</button>
        <button onclick="showRanking()">🏆 ランキング</button>
        <div id="result"></div>
        <script>
          async function play(hand) {
            const res = await fetch('/janken', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ 
                text: hand, 
                userId: 'test-user-1',
                userName: 'テストユーザー'
              })
            });
            const data = await res.json();
            document.getElementById('result').textContent = data.text;
          }
          
          async function showRanking() {
            const res = await fetch('/janken-ranking', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({})
            });
            const data = await res.json();
            document.getElementById('result').textContent = data.text;
          }
        </script>
      </body>
    </html>
  `);
});

// ヘルスチェック
app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><meta charset="UTF-8"><title>Dooray じゃんけんBot</title></head>
      <body style="font-family: sans-serif; max-width: 600px; margin: 50px auto; padding: 20px;">
        <h1>🎮 Dooray じゃんけんBot</h1>
        <p>✅ Server is running!</p>
        <p><a href="/test">テストページはこちら</a></p>
        <h2>📝 使い方</h2>
        <ul>
          <li><code>POST /janken</code> - じゃんけんをプレイ</li>
          <li><code>POST /janken-ranking</code> - ランキング表示</li>
        </ul>
      </body>
    </html>
  `);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Dooray じゃんけんBot server is running on port ${PORT}`);
  console.log(`📍 Test page: http://localhost:${PORT}/test`);
});
