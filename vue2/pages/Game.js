let Game = {
  name: "Game",

  data() {
    return {
      mode: this.$route.params.mode,
      index_question: 0,
      total_question: this.$route.params.mode == "casual" ? 10 : 20,
      saat: 0,
      minit: 0,
      hint: 3,
      score: 0,
      masaId: 0,
      question_number: 0,

      soalan: null,
      p1: null,
      p2: null,
      p3: null,
      p4: null,
		betul: null,

		dahTekan: false,
    };
  },

  mounted() {
    console.log("mounted");
    console.log(QUIZ_QUESTIONS[0].question);
    this.init();
  },
  methods: {
    init() {
      this.randomPickNumber();
      this.timer();
    },
    randomPickNumber() {
      this.question_number = Math.floor(Math.random() * QUIZ_QUESTIONS.length);
      this.soalan = QUIZ_QUESTIONS[this.question_number].question;
      this.p1 = QUIZ_QUESTIONS[this.question_number].choices[0];
      this.p2 = QUIZ_QUESTIONS[this.question_number].choices[1];
      this.p3 = QUIZ_QUESTIONS[this.question_number].choices[2];
      this.p4 = QUIZ_QUESTIONS[this.question_number].choices[3];
		this.betul = QUIZ_QUESTIONS[this.question_number].correct;
    },
    timer() {
      this.masaId = setInterval(() => {
        if (this.saat >= 60) {
          this.minit++;
          this.saat = 0;
        }
        this.saat += 1;
      }, 1000);
    },
    semak(e,num) {
		console.log(e.target);
		// console.log(this.betul);
		if (e.target.textContent == this.betul) {
			alert("uhijf")
			e.target.classList.add('betul');
		}else {
			
		}

      // console.log(e);
    },
  },

  template: `
				<div class="gameContainer">
				<div class="atas">
					<div class="state">
						<h5>MODE = {{ mode }}</h5>
						<h5>QUESTION = {{ index_question+1 }}/{{ total_question }}</h5>
						<h5>SCORE = {{ score }}</h5>
						<h5>TIME = {{ saat }}:{{ minit }}</h5>
						<h5>HINT = {{ hint }}</h5>

					</div>
					<div class="button_game">
						<button class="btn btn-primary">Hint</button><br>
						<button class="btn btn-secondary">Pause</button><br>
						<button class="btn btn-warning">Restart</button><br>
						<button class="btn btn-danger">Exit</button>
					</div>
				</div>
				<div class="bar"></div>
				<h2>{{ soalan }}</h2>
				<div class="bawah">
					<button @click="(e) => semak(e,0)"><i>A</i><p>{{ p1 }}</p></button>
					<button @click="(e) => semak(e,1)"><i>C</i><p>{{ p2 }}</p></button>
					<button @click="(e) => semak(e,2)"><i>C</i><p>{{ p3 }}</p></button>
					<button @click="(e) => semak(e,3)"><i>D</i><p>{{ p4 }}</p></button>
				</div>
			</div>
	`,
};