let Game = {
	name:"Game",
	
	methods:{
		init(){
			// console.log(this.$router.params.mode);
		},
		
	},

	mounted(){
		this.init()
		    this.mode = this.$route.params.mode;
        console.log("Mode dipilih:", this.mode);
	},
	template:`sd`
}