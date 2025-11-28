const Leaderboard = {
  template: `
        <div class="leaderboard-container">
            <div class="leaderboard-header d-flex justify-content-between align-items-center mb-4 p-3 bg-light rounded shadow-sm">
                <h1>Leaderboard</h1>
                <div class="btn-group" role="group">
                    <button @click="filterMode('casual')" class="btn" :class="{'btn-primary': mode === 'casual', 'btn-outline-primary': mode !== 'casual'}">Casual</button>
                    <button @click="filterMode('expert')" class="btn" :class="{'btn-primary': mode === 'expert', 'btn-outline-primary': mode !== 'expert'}">Expert</button>
                </div>
            </div>
            
            <table class="table table-striped table-hover">
                <thead>
                    <tr>
                        <th scope="col">#</th>
                        <th scope="col">Name</th>
                        <th scope="col">Score</th>
                        <th scope="col">Time</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-if="sortedLeaders.length === 0">
                        <td colspan="4" class="text-center text-muted">No records found for this mode.</td>
                    </tr>
                    <tr v-for="(player, index) in sortedLeaders" :key="index">
                        <th scope="row">{{ index + 1 }}</th>
                        <td>{{ player.name }}</td>
                        <td>{{ player.score }} / {{ mode === 'casual' ? 10 : 20 }}</td>
                        <td>{{ formatTime(player.time) }}</td>
                    </tr>
                </tbody>
            </table>
            
            <div class="d-grid gap-2">
                <button @click="exitLeaderboard" class="btn btn-secondary mt-3">Exit</button>
            </div>
        </div>
    `,
  data() {
    return {
      leaderboards: {},
      mode: this.$route.params.mode || "casual",
    };
  },
  mounted() {
    this.loadLeaderboards();
  },
  watch: {
    "$route.params.mode"(newMode) {
      this.mode = newMode;
    },
  },
  computed: {
    sortedLeaders() {
      if (!this.leaderboards[this.mode]) {
        return [];
      }
      return this.leaderboards[this.mode].sort((a, b) => {
        if (b.score !== a.score) {
          return b.score - a.score;
        }
        return a.time - b.time;
      });
    },
  },
  methods: {
    loadLeaderboards() {
      this.leaderboards = JSON.parse(
        localStorage.getItem("leaderboards") || "{}"
      );
    },
    filterMode(newMode) {
      this.$router.push({ name: "leaderboard", params: { mode: newMode } });
    },
    exitLeaderboard() {
      this.$router.push({ name: "index" });
    },
    formatTime(timer) {
      const minutes = Math.floor(timer / 60);
      const seconds = timer % 60;
      return `${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`;
    },
  },
};
