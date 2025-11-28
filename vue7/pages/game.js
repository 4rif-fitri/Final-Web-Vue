let Game = {
	name:"Game",
	template:``,
	data(){
		return{

		}
	},
	methods:{
		
	},
	mounted(){
		this.mode = this.$route.params.mode
		console.log(this.mode);
	}
}