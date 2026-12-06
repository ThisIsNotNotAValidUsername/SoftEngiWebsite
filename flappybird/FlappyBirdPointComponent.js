class FlappyBirdPointComponent extends Component {
    speed = 200

    start() {

    }

    update() {
        this.transform.position.x -= this.speed * Time.deltaTime
    }

    onTriggerEnter(other, mtv) {
        FlappyBirdGlobals.points += 1
        console.log("Points: " + FlappyBirdGlobals.points)
    }
}