const Leaderboard = {
    name:"Leaderboard",
    data(){
        return {
            mode:this.$route.params.mode
        }
    },
    mounted(){
        this.loadSaveGame()
    },
    methods:{
        exit(){
            this.$router.push("/")
        },
        easyFilter(){
            this.mode = 'easy'
        },
        hardFilter(){
            this.mode = 'hard'
        },
        loadSaveGame(){
            const saveGame = JSON.parse(localStorage.getItem("save_game"))
            if(!saveGame)return
            this.$router.push({name:"game",params:{mode:saveGame.mode}})
        }
    },
    computed:{
        ranksByMoves(){
            const data = JSON.parse(localStorage.getItem("saved_records")) || []
            if(data.length <= 0)return null

            const modeData = data.filter(d => d.mode == this.mode)
            if(modeData.length <= 0)return null

            modeData.sort((a,b) => {
                if(a.moves < b.moves){
                    return -1
                }
                if(a.moves > b.moves){
                    return 1
                }
                return 0
            })
            return modeData.slice(0,10)
        },
        ranksByTime(){
            const data = JSON.parse(localStorage.getItem("saved_records")) || []
            if(data.length <= 0)return null

            const modeData = data.filter(d => d.mode == this.mode)
            if(modeData.length <= 0)return null

            modeData.sort((a,b) => {
                if(a.minutes < b.minutes){
                    return -1
                }else if(a.minutes == b.minutes){
                    if(a.seconds < b.seconds){
                        return -1
                    }else if(a.seconds == b.seconds){
                        return 0
                    }else{
                        return 1
                    }
                }else{
                    return 1
                }
            })
            return modeData.slice(0,10)
        }
    },
    template:`
        <div class='vh-100 vw-100 d-flex flex-column gap-3 align-items-center justify-content-center'>
            <h2>Leaderboard</h2>
            <div>
                <button @click='easyFilter' :class="{active:mode=='easy'}" class='btn filter'>Easy Mode</button>
                |
                <button @click='hardFilter' :class="{active:mode=='hard'}" class='btn filter'>Hard Mode</button>
            </div>
            <div v-if="!ranksByMoves || !ranksByTime" class='text-center p-4'>
                No records yet.
            </div>
            <div v-if='ranksByMoves && ranksByTime' class='d-flex gap-3'>
                <table class='table table-striped' style='width:250px'>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Move</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for='(record,i) in ranksByMoves'>
                            <td>{{i+1}}</td>
                            <td>{{record.name}}</td>
                            <td>{{record.moves}}</td>
                        </tr>
                    </tbody>
                </table>

                <table class='table table-striped' style='width:250px'>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Name</th>
                            <th>Time</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for='(record,i) in ranksByTime'>
                            <td>{{i+1}}</td>
                            <td>{{record.name}}</td>
                            <td>{{record.minutes < 10 ? '0'+record.minutes : record.minutes}}:{{record.seconds < 10 ? '0'+record.seconds : record.seconds}}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <button @click='exit' class='btn btn-danger'>Exit</button>
        </div>
        <div class="ok">
        </div>
    `
}
export default Leaderboard;