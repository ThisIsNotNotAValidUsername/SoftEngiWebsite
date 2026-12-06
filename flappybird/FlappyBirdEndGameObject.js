class FlappyBirdEndGameObject extends GameObject {
    constructor() {
        super("FlappyBirdEndGameObject")
        this.addComponent(new FlappyBirdEndComponent())
    }
}