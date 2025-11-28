const Index = {
  template: `
        <div class="card-index">
            <div class="card-index-iner">
                <h1 class="text-center mb-3">Quiz Challenge 🧠</h1>
                <button @click="startGame('casual')" class="btn btn-success m-2 w-100">Casual Mode (10 Questions)</button><br>
                <button @click="startGame('expert')" class="btn btn-danger m-2 w-100">Expert Mode (20 Questions)</button><br>
                <button @click="toLeaderboard" class="btn btn-primary m-2 w-100">Leaderboard</button>
            </div>
        </div>
    `,
  methods: {
    startGame(mode) {
      this.$router.push({ name: "game", params: { mode: mode } });
    },
    toLeaderboard() {
      this.$router.push({ name: "leaderboard", params: { mode: "casual" } });
    },
  },
};
