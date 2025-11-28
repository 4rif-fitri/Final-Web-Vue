let Index = {
	name:"Index",
	template:`
		<h1>LOREM</h1>
		<button @click="go('casual')">LOREM</button>
	`,
	methods:{
		go(a){
			this.$router.push({name:"Game",params:{mode:a}})
		}
	},
	data(){
		return{

		}
	},
	mounted(){

	}
}