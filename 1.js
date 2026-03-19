  // ---------- Game State ----------
  let balance  = 50;
  let bet      = 10;
  let totalWon = 0;
  let spins    = 0;
  let isSpinning = false;

  const symbols = ["🍒", "🍋", "🍊", "🍇", "⭐", "💎"];
  const payouts = { "🍒": 2, "🍋": 3, "🍊": 5, "🍇": 10, "⭐": 20, "💎": 50 };

  // Win image URLs — jackpot and regular win
  const jackpotImages = [
    "https://media.giphy.com/media/26tOZ42Mg6pbTUPHW/giphy.gif",  // money rain
    "https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif",  // celebration
    "https://media.giphy.com/media/5xaOcLDE0kRuBRoIeKc/giphy.gif" // confetti
  ];

  const winImages = [
    "kakegurui.jpeg",
    "https://media.giphy.com/media/artj92V8o75VPL7AeQ/giphy.gif",  // nice
    "https://media.giphy.com/media/l0HlTy9x8FZo0XO1i/giphy.gif"   // thumbs up
  ];

  function randomFrom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function showWinImage(isJackpot) {
    const container = document.getElementById("winImage");
    const src = isJackpot ? randomFrom(jackpotImages) : randomFrom(winImages);

    container.innerHTML = `
      <img 
        src="${src}" 
        alt="${isJackpot ? 'JACKPOT!' : 'You won!'}" 
        class="win-img ${isJackpot ? 'jackpot-img' : ''}"
        onerror="this.style.display='none'"
      />
    `;
  }

  function clearWinImage() {
    document.getElementById("winImage").innerHTML = "";
  }

  // ---------- Bet Controls ----------
  function changeBet(amount) {
    setBet(bet + amount);
  }

  function setBet(amount) {
    bet = Math.max(10, Math.min(balance, amount));
    document.getElementById("bet").textContent = bet;
  }

  function randomSymbol() {
    return symbols[Math.floor(Math.random() * symbols.length)];
  }

  function spin() {
    if (isSpinning || balance < bet) return;

    isSpinning = true;
    balance -= bet;
    spins++;
    updateDisplay();
    clearWinImage();

    const spinBtn = document.getElementById("spinBtn");
    spinBtn.disabled = true;
    spinBtn.textContent = "wait lang...";
    document.getElementById("message").textContent = "";

    ["reel1", "reel2", "reel3"].forEach(id => {
      document.getElementById(id).classList.add("spinning");
    });

    const shuffleInterval = setInterval(() => {
      document.getElementById("reel1").textContent = randomSymbol();
      document.getElementById("reel2").textContent = randomSymbol();
      document.getElementById("reel3").textContent = randomSymbol();
    }, 80);

    setTimeout(() => {
      clearInterval(shuffleInterval);

      const r1 = randomSymbol();
      const r2 = randomSymbol();
      const r3 = randomSymbol();

      document.getElementById("reel1").textContent = r1;
      document.getElementById("reel2").textContent = r2;
      document.getElementById("reel3").textContent = r3;

      ["reel1", "reel2", "reel3"].forEach(id => {
        document.getElementById(id).classList.remove("spinning");
      });

      checkWin(r1, r2, r3);

      spinBtn.disabled = false;
      spinBtn.textContent = "testing mo kung swerte ka o malas";
      isSpinning = false;

    }, 600);
  }

  // ---------- Check win ----------
  function checkWin(r1, r2, r3) {
    const msg = document.getElementById("message");

    if (r1 === r2 && r2 === r3) {
      const win = bet * payouts[r1] * 3;
      balance  += win;
      totalWon += win;
      msg.style.color = "#00ff88";
      msg.textContent = "Hoyyyy! JACKPOT Nanalo ka ng jacket at $" + win + "!";
      showWinImage(true);

    } else if (r1 === r2 || r2 === r3 || r1 === r3) {
      const matched = (r1 === r2) ? r1 : (r2 === r3) ? r2 : r1;
      const win = bet * payouts[matched];
      balance  += win;
      totalWon += win;
      msg.style.color = "gold";
      msg.textContent = "isa pa isa pa isa pa. nanalo ka ng $" + win + "!";
      showWinImage(false);

    } else {
      msg.style.color = "#ff6b6b";
      msg.textContent = "ipaikot mo sa iba, malay mo swertihin";
      // no image on loss
    }

    if (balance <= 0) {
      setTimeout(() => {
        alert("malas mong tao, oh heto utang ka muna samin ng bente. bayaran mo next month.");
        balance = 20;
        totalWon = 0;
        spins = 0;
        setBet(5);
        updateDisplay();
      }, 500);
    }

    updateDisplay();
  }

  function updateDisplay() {
    document.getElementById("balance").textContent  = balance;
    document.getElementById("totalWon").textContent = totalWon;
    document.getElementById("spinCount").textContent = spins;
  }