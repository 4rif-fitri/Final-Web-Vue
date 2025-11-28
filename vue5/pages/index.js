let Index = {
  name: "Index",
  methods: {
	game(mode){
		console.log(mode);
		this.$router.push({name:"Game",params:{mode:mode}})
	}
  },
  mounted() {
  },
  template: `
  <h1>Game</h1>
  <button @click="game('casual')">Casual</button>
	`,
};