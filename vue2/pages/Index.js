let Index = {
  name: "Index",
  mounted() {
    this.loadSaveGame();
  },
  methods: {
    toCasual() {
      this.$router.push({ name: "game", params: { mode: "casual" } });
    },
    toExpert() {
      this.$router.push({ name: "game", params: { mode: "expert" } });
    },
    toLeaderBoard() {
      this.$router.push({
        name: "leaderboard",
        params: { mode: "leaderboard" },
      });
    },
    loadSaveGame() {

    },
  },
  template: `
  
			<div class="bg-white p-5">
				<h1 class="text-center mb-3 ">Qiuzz 🧠</h1>
				<button @click="toCasual" class="btn btn-success m-2 w-100">Casual</button><br>
				<button @click="toExpert" class="btn btn-danger m-2 w-100">Expert</button><br>
				<button @click="toLeaderBoard" class="btn btn-primary m-2 w-100">Leaderboard</button>
			</div>
  `,
};