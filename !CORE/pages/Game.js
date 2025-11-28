const Game = {
    name:"Game",
    data(){
        return {
            mode:this.$route.params.mode,
            cards:this.$route.params.mode == 'easy' ? 12 : 30,
            moves:0,
            matches:0,
            seconds:0,
            minutes:0,
            gameState:[],
            pickedCard:null,
            timer:null,
            gameOn:false,
            autoSave:false,
            canClickCards:true,
            paused:false,
            name:"",
            reshuffled:false,
            streak:0,
            hints:2,
            canReshuffle:true
        }
    },
    created(){
        window.addEventListener('beforeunload',this.saveGame)
    },
    beforeDestroy(){
        window.removeEventListener('beforeunload',this.saveGame)
    },
    mounted(){
        this.initGameState()
        this.loadSaveGame()
    },
    methods:{
        initGameState(){
            let arr = []
            let idx = 0;
            for(let i=0;i<this.cards;i++){
                const cardObj = {
                    id:`card_${i}`,
                    num:idx,
                    img:`./images/${idx}.png`,
                    matched:false,
                    hinted:false,
                    flipped:false
                }

                arr.push(cardObj)

                if(i % 2 != 0)idx++
            }
            this.gameState = arr.sort(()=>Math.random()-0.5)
        },
        clickCard(e){
            if(!this.canClickCards)return
            if(!this.gameOn){
                this.gameOn = true
                this.autoSave = true
                this.startTimer()
            }

            const card = e.target
            if(card.classList.contains('flip'))return

            this.gameState.map(c => {
                if(c.id == card.getAttribute('id')){
                    c.flipped = true
                }
            })

            if(!this.pickedCard){
                const pickedCardObj = {
                    id:card.getAttribute('id'),
                    num:card.getAttribute('name')
                }
                this.pickedCard = pickedCardObj
            }else{

                this.gameState.map(c => {
                    if(c.hinted){
                        c.hinted = false
                    }
                })

                if(this.pickedCard.num == card.getAttribute('name')){

                    this.gameState.map(c => {
                        if(c.id == card.getAttribute('id') || c.id == this.pickedCard.id){
                            c.matched = true
                        }
                    })

                    this.pickedCard = null
                    this.matches++
                    this.streak++
                    console.log("Streak: "+this.streak)
                    if(this.streak >= 3){
                        console.log("Time Reduced")
                        this.seconds -= 2
                        if(this.seconds < 0){
                            if(this.minutes > 0){
                                this.minutes--
                                this.seconds = 60 + this.seconds
                            }else{
                                this.seconds = 0
                            }
                        }
                        this.streak = 0
                    }

                    if(this.matches == this.winMatches){
                        this.deleteSaveGame()
                        this.stopTimer()
                        this.gameOn = false
                        this.autoSave = false
                    }

                }else{

                    this.canClickCards = false
                    this.streak = 0
                    let pickedCardHolder = this.pickedCard
                    this.pickedCard = null
                    this.canReshuffle = false

                    setTimeout(()=>{
                        this.gameState.map(c => {
                            if(c.id == card.id || c.id == pickedCardHolder.id){
                                c.flipped = false
                            }
                        })
                        this.canClickCards = true
                        this.canReshuffle = true
                    },1000)

                    

                }

                this.moves++

            }
        },
        startTimer(){
            this.timer = setInterval(()=>{
                if(this.paused)return

                this.seconds++
                if(this.seconds >= 60){
                    this.seconds = 0
                    this.minutes++
                }
            },1000)
        },
        stopTimer(){
            clearInterval(this.timer)
            this.timer = null
        },
        pause(){
            this.paused = true
        },
        unpause(){
            this.paused = false
        },
        restart(){
            this.moves = 0
            this.matches = 0
            this.seconds = 0
            this.minutes = 0
            this.gameState = []
            this.pickedCard = null
            this.gameOn = false
            this.autoSave = false
            this.canClickCards = true
            this.paused = false
            this.reshuffled = false
            this.streak = 0
            this.hints = 2
            
            this.initGameState()
            this.stopTimer()
            this.deleteSaveGame()
        },
        exit(){
            this.restart()
            this.$router.push("/")
        },
        saveGame(){
            if(!this.autoSave)return
            if(this.$route.name != 'game')return
            const saveGameObj = {
                mode:this.mode,
                moves:this.moves,
                seconds:this.seconds,
                minutes:this.minutes,
                matches:this.matches,
                gameState:this.gameState,
                reshuffled:this.reshuffled,
                streak:this.streak,
                hints:this.hints,
                pickedCard: this.pickedCard
            }

            localStorage.setItem("save_game",JSON.stringify(saveGameObj))
        },
        loadSaveGame(){
            const data = JSON.parse(localStorage.getItem("save_game")) || []
            if(data.length <= 0)return

            this.mode = data.mode
            this.moves = data.moves
            this.seconds = data.seconds
            this.minutes = data.minutes
            this.matches = data.matches
            this.gameState = data.gameState
            this.reshuffled = data.reshuffled
            this.streak = data.streak
            this.hints = data.hints
            this.pickedCard = data.pickedCard

            this.gameOn = true
            this.startTimer()
            this.paused = true
            this.autoSave = true
        },
        deleteSaveGame(){
            localStorage.removeItem("save_game")
        },
        submitRecord(){
            if(this.name.trim() == "")return alert("Please enter a name")
            const recordObj = {
                mode:this.mode,
                name:this.name,
                moves:this.moves,
                seconds:this.seconds,
                minutes:this.minutes
            }

            const data = JSON.parse(localStorage.getItem("saved_records")) || []
            
            data.push(recordObj)
            localStorage.setItem("saved_records",JSON.stringify(data))
            
            this.$router.push({name:"leaderboard",params:{mode:this.mode}})
        },
        reshuffle(){
            if(this.reshuffled)return
            if(!this.canReshuffle)return
            if(!this.gameOn)return

            this.gameState.sort(()=>Math.random()-0.5)
            this.reshuffled = true
            this.seconds += 3
            if(this.seconds >= 60){
                this.seconds = 0
                this.minutes++
            }
        },
        hint(){
            console.log("Hint used")
            this.hints--

            let wrongCardsArr = []
            document.querySelectorAll('.c').forEach(c => {
                if(c.getAttribute('name') != this.pickedCard.num && !c.classList.contains("match")){
                    wrongCardsArr.push(c)
                }
            })
            let wrongCard = wrongCardsArr[Math.floor(Math.random()*wrongCardsArr.length)]
            
            let rightCardsArr = []
            document.querySelectorAll('.c').forEach(c => {
                if(c.getAttribute('name') == this.pickedCard.num && c.getAttribute("id") != this.pickedCard.id){
                    rightCardsArr.push(c)
                }
            })
            let rightCard = rightCardsArr[0]

            this.gameState.map(c => {
                if(wrongCard){
                    if(c.id == wrongCard.id){
                        c.hinted = true
                    }
                }
                if(c.id == rightCard.id){
                    c.hinted = true
                }
            })

        }   
    },
    computed:{
        winMatches(){
            return this.cards / 2;
        },
        cardsContainerStyles(){
            return {
                display:"grid",
                gridTemplateColumns:`125px 125px 125px 125px ${this.mode == 'easy' ? '' : '125px'}`,
                gap:"20px"
            }
        },
        cardStyles(){
            return {
                width:"125px",
                height:"175px",
                boxShadow:"2px 2px 10px 1px rgba(0,0,0,0.7)",
                display:"flex",
                alignItems:"center",
                justifyContent:"center",
                borderRadius:"10px"
            }
        },
        rankByMoves(){
            const data = JSON.parse(localStorage.getItem("saved_records")) || []
            if(data.length <= 0)return 1

            const modeData = data.filter(d => d.mode == this.mode)
            if(modeData <= 0)return 1

            let currentRank = modeData.length
            modeData.forEach(r => {
                if(this.moves < r.moves){
                    currentRank--
                }
            })
            return currentRank + 1
        },
        rankByTime(){
            const data = JSON.parse(localStorage.getItem("saved_records")) || []
            if(data.length <= 0)return 1

            const modeData = data.filter(d => d.mode == this.mode)
            if(modeData <= 0)return 1

            let currentRank = modeData.length
            modeData.forEach(r => {
                if(this.minutes < r.minutes){
                    currentRank--
                }else if(this.minutes == r.minutes){
                    if(this.seconds < r.seconds){
                        currentRank--
                    }
                }
            })
            return currentRank + 1
        }
    },
    template:`
        <div class='mx-auto my-4 d-flex gap-3' style='width:fit-content'>
            <div :style='cardsContainerStyles'>
                <div :id='card.id' :name='card.num' class='c' @click='clickCard' :class="{hint:card.hinted,match:card.matched,flip:card.matched || card.flipped,unflip:!card.matched || !card.flipped}" :style='cardStyles' v-for='card in gameState'>
                    <img :src='card.img' width='100'>
                </div>
            </div>
            <div style='width:150px;position:sticky;top:0'>
                <p><span class='fw-semibold'>Mode</span> : {{this.mode.charAt(0).toUpperCase()+mode.slice(1,)}}</p>
                <p><span class='fw-semibold'>Move</span> : {{moves}}</p>
                <p><span class='fw-semibold'>Time</span>  : {{minutes < 10 ? '0' + minutes : minutes}}:{{seconds < 10 ? '0' + seconds : seconds}}</p>
                <p><span class='fw-semibold'>Match</span> : {{matches}}/{{winMatches}}</p>
                <p><span class='fw-semibold'>Hints</span> : {{hints}}</p>
                <div class='d-flex flex-column gap-2'>
                    <button @click='hint' :class='{disabled:hints <= 0 || !pickedCard}' class='btn btn-primary'>Hint</button>
                    <button :class='{disabled:reshuffled || !canReshuffle || !this.gameOn}' @click='reshuffle' class='btn btn-warning'>Reshuffle</button>
                    <button @click='pause' class='btn btn-secondary'>Pause</button>
                    <button @click='restart' class='btn btn-secondary'>Restart</button>
                    <button @click='exit' class='btn btn-secondary'>Exit</button>
                </div>
            </div>
            <div v-if='paused' class='backdrop'>
                <div class='dialog'>
                    <h3>PAUSE</h3>
                    <button @click='unpause' class='btn btn-secondary'>Continue</button>
                </div>
            </div>
            <div v-if='matches==winMatches' class='backdrop'>
                <div class='dialog'>
                    <h3>COMPLETE</h3>
                    <div>
                        <p><span class='fw-semibold'>Mode</span> : {{this.mode.charAt(0).toUpperCase()+mode.slice(1,)}}</p>
                        <p><span class='fw-semibold'>Move</span> : {{moves}} | Rank <span class='fw-semibold'>#{{rankByMoves}}</span></p>
                        <p><span class='fw-semibold'>Time</span>  : {{minutes < 10 ? '0' + minutes : minutes}}:{{seconds < 10 ? '0' + seconds : seconds}} | Rank <span class='fw-semibold'>#{{rankByTime}}</span></p>
                    </div>
                    <div class='d-flex flex-column gap-2'>
                        <input class='p-2' type='text' v-model='name' placeholder='Enter name...'>
                        <button @click='submitRecord' class='btn btn-success'>Submit</button>
                    </div>
                </div>
            </div>
        </div>
    `
}
export default Game;