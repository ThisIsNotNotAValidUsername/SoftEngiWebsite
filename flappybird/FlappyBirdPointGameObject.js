class FlappyBirdPointGameObject extends GameObject {
    pointHeight = 1000

    constructor() {
        super("FlappyBirdPointGameObject")
        this.layer = "object"
        this.addComponent(new FlappyBirdPointComponent())
        this.addComponent(new Collider(), {
            isTrigger: true
        })

        this.centerOffset = new Vector2(0, 0)
        this.addComponent(new Polygon(), {
            points: [
                new Vector2(0, 0),
                new Vector2(30, 0),
                new Vector2(30, this.pointHeight),
                new Vector2(0, this.pointHeight),
            ],
            fillStyle: "transparent",
            strokeStyle: "transparent",
            lineWidth: 3,
        })
    }
}