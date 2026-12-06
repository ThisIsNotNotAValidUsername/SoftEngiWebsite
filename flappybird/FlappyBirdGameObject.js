class FlappyBirdGameObject extends GameObject {
    constructor() {
        super("FlappyBirdGameObject")
        this.layer = "player"
        this.addComponent(new FlappyBirdComponent())
        this.addComponent(new Collider())
        this.addComponent(new RigidBody())

        this.centerOffset = new Vector2(0, 30)
        this.addComponent(new Polygon(), {
            points: [
                new Vector2(0, 0),
                new Vector2(30, 30),
                new Vector2(0, 60),
                new Vector2(-30, 30),
            ],
            fillStyle: "yellow",
            strokeStyle: "black",
            lineWidth: 3,
        })
    }
}