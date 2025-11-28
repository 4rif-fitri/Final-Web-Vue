let Index = {
	name:"Index",
	template:`
		<h1>LOREM</h1>
		<button class="btn btn-primary" @click="go('casual')">Casual</button>
	`,
	mounted(){

	},
	methods:{
		go(xx){
			// console.log(xx);
			this.$router.push({name:"Game",params:{mode:xx}})
		}
	},
	data(){
		return{

		}
	}
}