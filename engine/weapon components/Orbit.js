class Orbit extends Component {
    health = null
    speed = null
    damage = null
    aoe = null
    lifespan = null
    immortal = false

    lifetime = 0

    start() {
        if (this.health === null || this.speed === null || this.damage === null || this.aoe === null || this.lifespan === null) {
            console.log("Orbit component missing parameters")
            this.gameObject.destroy()
        }
    }
}