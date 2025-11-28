const Index = {
    name:"Index",
    mounted(){
        this.loadSaveGame()
    },
    methods:{
        toGameEasy(){
            this.$router.push({name:"game",params:{mode:"easy"}})
        },
        toGameHard(){
            this.$router.push({name:"game",params:{mode:"hard"}})
        },
        toLeaderboard(){
            this.$router.push({name:"leaderboard",params:{mode:"easy"}})
        },
        loadSaveGame(){
            const saveGame = JSON.parse(localStorage.getItem("save_game"))
            if(!saveGame)return
            console.log(saveGame);
            this.$router.push({name:"game",params:{mode:saveGame.mode}})
        }
    },
    template:`
        <div class='vh-100 vw-100 d-flex flex-column gap-3 align-items-center justify-content-center'>
            <h2>Flip & Match</h2>
            <div class='flex-column gap-3 d-flex'>
                <button @click='toGameEasy' class='btn btn-primary'>Easy Mode</button>
                <button @click='toGameHard' class='btn btn-danger'>Hard Mode</button>
                <button @click='toLeaderboard' class='btn btn-warning'>Leaderboard</button>
            </div>
        </div>
    `
}
export default Index;