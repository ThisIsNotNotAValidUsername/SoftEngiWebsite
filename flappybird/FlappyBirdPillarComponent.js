class FlappyBirdPillarComponent extends Component {
    speed = 200

    start() {

    }

    update() {
        this.transform.position.x -= this.speed * Time.deltaTime
    }
}