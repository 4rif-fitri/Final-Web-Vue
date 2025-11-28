let Game = {
	name:"Game",
	data(){
		return{

		}
	},
	methods:{

	},
	mounted(){
		// console.log(this.$router.params.mode);
		this.mode = this.$route.params.mode
		console.log(this.mode);
	},
	template:`
		<h1>Lorem</h1>
	`
}