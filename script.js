const gameEl = document.getElementById('game');

const characters = [
  { name: 'Haru (春)', skill: 'Bloom Boost', desc: 'Bonus 1.5x saat benar 2x berturut-turut' },
  { name: 'Natsu (夏)', skill: 'Fire Focus', desc: 'Tidak kehilangan HP setelah salah sekali' },
  { name: 'Aki (秋)', skill: 'Leaf Guard', desc: 'Jawaban salah pertama tiap level diabaikan' },
  { name: 'Fuyu (冬)', skill: 'Frost Mind', desc: 'Waktu menjawab +5 detik' }
];

const questions = [
  { q: 'Bahasa Jepangnya musim semi?', a: 'haru' },
  { q: 'Bahasa Jepangnya musim panas?', a: 'natsu' },
  { q: 'Bahasa Jepangnya musim gugur?', a: 'aki' },
  { q: 'Bahasa Jepangnya musim dingin?', a: 'fuyu' },
  { q: 'Fuyu wa nan desu ka?', a: 'musim dingin' },
  { q: 'Aki wa nan desu ka?', a: 'musim gugur' },
  { q: 'Berapa bahasa Jepangnya empat musim?', a: 'shiki' },
  { q: 'Apa bahasa Jepangnya dua musim?', a: 'kisetsu' },
  { q: 'Natsu to fuyu wa nan desu ka?', a: 'musim panas dan musim dingin' },
  { q: 'Haru wa nan desu ka?', a: 'musim semi' }
];

let player = null;
let hp = 3;
let score = 0;
let streak = 0;
let level = 0;
let immune = false;

function startGame() {
  gameEl.innerHTML = '<h2>Pilih Karakter</h2>';
  characters.forEach((ch, i) => {
    const btn = document.createElement('button');
    btn.textContent = `${ch.name} - ${ch.skill}`;
    btn.onclick = () => selectCharacter(i);
    gameEl.appendChild(btn);
  });
}

function selectCharacter(i) {
  player = characters[i];
  gameEl.innerHTML = `<h2>${player.name}</h2><p>${player.desc}</p>`;
  setTimeout(nextQuestion, 1000);
}

function nextQuestion() {
  if (level >= questions.length) return endGame();
  const q = questions[level];
  gameEl.innerHTML = `<h3>${q.q}</h3>
    <input id="answer" placeholder="jawab di sini..." autofocus/>
    <br><button onclick="checkAnswer()">Jawab</button>
    <p>❤️ HP: ${hp} | ⭐ Skor: ${score}</p>`;
}

function checkAnswer() {
  const ans = document.getElementById('answer').value.trim().toLowerCase();
  const correct = questions[level].a.toLowerCase();
  if (ans === correct) {
    streak++;
    let bonus = 10;
    if (player.name.includes('Haru') && streak >= 2) bonus *= 1.5;
    score += Math.round(bonus);
    level++;
    nextQuestion();
  } else {
    if (player.name.includes('Aki') && streak === 0) {
      level++;
      nextQuestion();
      return;
    }
    if (player.name.includes('Natsu') && !immune) {
      immune = true;
    } else {
      hp--;
    }
    streak = 0;
    if (hp <= 0) return endGame();
    nextQuestion();
  }
}

function endGame() {
  let rank = 'C';
  if (score >= 900) rank = 'S';
  else if (score >= 700) rank = 'A';
  else if (score >= 500) rank = 'B';

  const data = JSON.parse(localStorage.getItem('leaderboard') || '[]');
  data.push({ name: player.name, score, rank });
  localStorage.setItem('leaderboard', JSON.stringify(data));

  gameEl.innerHTML = `<h2>Game Selesai!</h2>
  <p>Karakter: ${player.name}</p>
  <p>Skor: ${score}</p>
  <p>Peringkat: ${rank}</p>
  <h3>Leaderboard</h3>`;

  data.sort((a,b)=>b.score-a.score).slice(0,5).forEach((d,i)=>{
    const p = document.createElement('p');
    p.textContent = `${i+1}. ${d.name} - ${d.score} pts (${d.rank})`;
    gameEl.appendChild(p);
  });

  const btn = document.createElement('button');
  btn.textContent = 'Main Lagi';
  btn.onclick = () => location.reload();
  gameEl.appendChild(btn);
}

startGame();
