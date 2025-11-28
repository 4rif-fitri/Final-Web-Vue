let Index = {
  template: `
			<div class="card shadow" style="width: 15rem;">
				<div class="card-header text-center">Quizz Minda Sihat</div>
				<div class="card-body">
					<div>
						<button @click="goGame('casual')" class="btn btn-success">Casual</button>
					</div>
					<div>
						<button @click="goGame('expert')" class="btn btn-danger">Expert</button>
					</div>
					<div>
						<button @click="goLeaderBoard()" class="btn btn-primary">LeaderBoard</button>
					</div>
				</div>
			</div>
	`,
  methods: {
    goGame(mode) {
		this.$router.push({ name: "Game", params: { mode: mode } });
	 },
    goLeaderBoard() {
		alert("qwerty")
	 },
  },
};