 let secretNumber;
    let chances = 0;
    let score = 0;
    let highScore = 0;
    let levelSelected = false;

    function startGame() {
      if (levelSelected) return;

      const difficulty = document.getElementById("difficulty").value;
      const feedback = document.getElementById("feedback");

      if (!difficulty) {
        alert("Please select a level to start!");
        return;
      }

      score = 0;
      chances = getChances(difficulty);
      secretNumber = Math.floor(Math.random() * 10) + 1;

      document.getElementById("score").textContent = score;
      document.getElementById("chances").textContent = chances;
      document.getElementById("highScore").textContent = highScore;
      feedback.textContent = "";
      feedback.className = "result";

      // Lock difficulty selection
      document.getElementById("difficulty").disabled = true;
      levelSelected = true;

      document.getElementById("gameArea").style.display = "block";
      document.getElementById("guessInput").value = "";
      document.getElementById("guessInput").focus();
    }

    function getChances(level) {
      switch (level) {
        case "easy": return 5;
        case "medium": return 7;
        case "hard": return 10;
        default: return 5;
      }
    }

    function checkGuess() {
      const guess = Number(document.getElementById("guessInput").value);
      const feedback = document.getElementById("feedback");

      if (!guess || guess < 1 || guess > 10) {
        feedback.textContent = "Please enter a number between 1 and 10.";
        feedback.className = "result error";
        return;
      }

      if (guess === secretNumber) {
        score++;
        chances += 2;
        feedback.textContent = `🎉 Correct! +1 Score, +2 chances! New number generated.`;
        feedback.className = "result success";
        secretNumber = Math.floor(Math.random() * 10) + 1;
        if (score > highScore) highScore = score;
      } else if (guess > secretNumber) {
        feedback.textContent = "📉 Too high!";
        feedback.className = "result error";
        chances--;
      } else {
        feedback.textContent = "📈 Too low!";
        feedback.className = "result error";
        chances--;
      }

      document.getElementById("score").textContent = score;
      document.getElementById("chances").textContent = chances;
      document.getElementById("highScore").textContent = highScore;
      document.getElementById("guessInput").value = "";
      document.getElementById("guessInput").focus();

      if (chances <= 0) {
        feedback.textContent = `❌ Game Over! The number was ${secretNumber}`;
        feedback.className = "result error";
        endGame();
      }
    }

    function endGame() {
      document.getElementById("difficulty").disabled = false;
      levelSelected = false;
      document.getElementById("gameArea").style.display = "none";
    }