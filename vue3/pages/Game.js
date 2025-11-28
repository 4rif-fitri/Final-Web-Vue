const Game = {
  template: `
        <div class="game-container">
            <div class="game-header d-flex justify-content-between align-items-center mb-4 p-3 bg-light rounded shadow-sm">
                <div>
                    <span class="badge bg-secondary me-2">Mode: {{ mode.toUpperCase() }}</span>
                    <span class="badge bg-primary">Question: {{ currentQuestionIndex + 1 }} / {{ totalQuestions }}</span>
                </div>
                <div>
                    <span class="badge bg-success me-2">Score: {{ score }}</span>
                    <span class="badge bg-warning text-dark">Time: {{ timeDisplay }}</span>
                </div>
            </div>
            
            <div class="card question-card">
                <div class="card-body">
                    <p class="card-text fw-bold fs-5">{{ currentQuestion.question }}</p>
                </div>
            </div>
            
            <div class="choices-container">
                <button 
                    v-for="(choice, index) in currentQuestion.choices" 
                    :key="index"
                    class="btn btn-choice w-100 mb-2"
                    :class="{ 
                        'btn-success': choice.state === 'correct', 
                        'btn-danger': choice.state === 'incorrect',
                        'btn-outline-primary': !choice.state
                    }"
                    :disabled="answered"
                    @click="checkAnswer(choice)"
                >
                    {{ choice.text }}
                </button>
            </div>
            
            <div class="game-controls d-flex justify-content-between mt-4">
                <button @click="openPauseModal" class="btn btn-outline-info">Pause</button>
                <button @click="restartGame" class="btn btn-outline-warning">Restart</button>
                <button @click="exitGame" class="btn btn-outline-danger">Exit</button>
            </div>
        </div>

        <div class="modal fade" id="pauseModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Game Paused</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <p>Your game is paused. Click continue to resume.</p>
                        <p v-if="isRestoredGame">This is a restored game. Click continue to resume.</p>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-primary" data-bs-dismiss="modal">Continue</button>
                    </div>
                </div>
            </div>
        </div>
      
        <div class="modal fade" id="completeModal" tabindex="-1" data-bs-backdrop="static" data-bs-keyboard="false">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Game Complete! 🎉</h5>
                    </div>
                    <div class="modal-body">
                        <p>Mode: <strong>{{ mode.toUpperCase() }}</strong></p>
                        <p>Final Score: <strong>{{ score }} / {{ totalQuestions }}</strong></p>
                        <p>Time Taken: <strong>{{ timeDisplay }}</strong></p>
                        <div class="mb-3">
                            <label for="playerName" class="form-label">Enter your name:</label>
                            <input type="text" class="form-control" id="playerName" v-model="playerName">
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button @click="submitScore" :disabled="!playerName" class="btn btn-success">Submit & Go to Leaderboard</button>
                    </div>
                </div>
            </div>
        </div>
    `,
  data() {
    return {
      mode: this.$route.params.mode,
      totalQuestions: 0,
      questions: [],
      currentQuestionIndex: 0,
      score: 0,
      timer: 0,
      timerInterval: null,
      answered: false,
      isRestoredGame: false,
      playerName: "",
    };
  },
  computed: {
    currentQuestion() {
      if (this.questions.length > 0) {
        return this.questions[this.currentQuestionIndex];
      }
      return { question: "", choices: [] };
    },
    timeDisplay() {
      const minutes = Math.floor(this.timer / 60);
      const seconds = this.timer % 60;
      return `${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`;
    },
  },
  mounted() {
    this.loadGameState();
  },
  methods: {
    loadGameState() {
      const savedGame = localStorage.getItem("autoSave");
      if (savedGame) {
        const data = JSON.parse(savedGame);
        this.mode = data.mode;
        this.totalQuestions = data.totalQuestions;
        this.questions = data.questions;
        this.currentQuestionIndex = data.currentQuestionIndex;
        this.score = data.score;
        this.timer = data.timer;
        this.isRestoredGame = true;
        this.openPauseModal();
      } else {
        this.setupNewGame();
        this.startGame();
      }
    },
    setupNewGame() {
      this.totalQuestions = this.mode === "casual" ? 10 : 20;
      const shuffledQuestions = this.shuffle(window.QUIZ_QUESTIONS).slice(
        0,
        this.totalQuestions
      );

      this.questions = shuffledQuestions.map((q) => {
        const choicesWithState = q.choices.map((c) => ({
          text: c,
          state: null,
        }));
        return {
          question: q.question,
          choices: this.shuffle(choicesWithState),
          correct: q.correct,
        };
      });
      this.currentQuestionIndex = 0;
      this.score = 0;
      this.timer = 0;
      this.isRestoredGame = false;
    },
    startGame() {
      this.startTimer();
      this.saveGameState();
    },
    startTimer() {
      this.timerInterval = setInterval(() => {
        this.timer++;
        this.saveGameState();
      }, 1000);
    },
    pauseTimer() {
      clearInterval(this.timerInterval);
    },
    checkAnswer(selectedChoice) {
      if (this.answered) return;
      this.answered = true;

      const correctChoice = this.currentQuestion.choices.find(
        (c) => c.text === this.currentQuestion.correct
      );

      if (selectedChoice.text === this.currentQuestion.correct) {
        this.score++;
        selectedChoice.state = "correct";
      } else {
        selectedChoice.state = "incorrect";
        if (correctChoice) {
          correctChoice.state = "correct";
        }
      }

      // Save game state after each answer
      this.saveGameState();

      setTimeout(() => {
        if (this.currentQuestionIndex < this.totalQuestions - 1) {
          this.currentQuestionIndex++;
          this.answered = false;
          // Reset choice states for the next question
          this.currentQuestion.choices.forEach((c) => (c.state = null));
        } else {
          this.completeGame();
        }
      }, 1000);
    },
    completeGame() {
      this.pauseTimer();
      localStorage.removeItem("autoSave");
      const completeModal = new bootstrap.Modal(
        document.getElementById("completeModal")
      );
      completeModal.show();
    },
    submitScore() {
      const leaderboards = JSON.parse(
        localStorage.getItem("leaderboards") || "{}"
      );
      const modeLeaders = leaderboards[this.mode] || [];

      const newEntry = {
        name: this.playerName,
        score: this.score,
        time: this.timer,
        date: new Date().toLocaleDateString(),
      };

      modeLeaders.push(newEntry);
      leaderboards[this.mode] = modeLeaders;
      localStorage.setItem("leaderboards", JSON.stringify(leaderboards));

      this.exitGame();
      this.$router.push({ name: "leaderboard", params: { mode: this.mode } });
    },
    openPauseModal() {
      this.pauseTimer();
      const pauseModal = new bootstrap.Modal(
        document.getElementById("pauseModal")
      );
      pauseModal.show();
      document
        .getElementById("pauseModal")
        .addEventListener("hidden.bs.modal", () => {
          this.startTimer();
        });
    },
    restartGame() {
      if (
        confirm("Are you sure you want to restart? All progress will be lost.")
      ) {
        this.exitGame();
        this.$router.push({ name: "game", params: { mode: this.mode } });
      }
    },
    exitGame() {
      this.pauseTimer();
      localStorage.removeItem("autoSave");
      this.$router.push({ name: "index" });
    },
    saveGameState() {
      const gameState = {
        mode: this.mode,
        totalQuestions: this.totalQuestions,
        questions: this.questions,
        currentQuestionIndex: this.currentQuestionIndex,
        score: this.score,
        timer: this.timer,
      };
      localStorage.setItem("autoSave", JSON.stringify(gameState));
    },
    shuffle(array) {
      let currentIndex = array.length,
        randomIndex;
      while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [
          array[randomIndex],
          array[currentIndex],
        ];
      }
      return array;
    },
  },
};
