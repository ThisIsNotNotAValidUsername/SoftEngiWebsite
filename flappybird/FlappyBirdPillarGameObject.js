class FlappyBirdPillarGameObject extends GameObject {
    pillarHeadWidth = 90
    pillarHeadHeight = 30
    pillarWidth = 60
    pillarHeight = 2000

    constructor() {
        super("FlappyBirdPillarGameObject")
        this.layer = "object"
        this.addComponent(new FlappyBirdPillarComponent())
        this.addComponent(new Collider(), {
            isTrigger: true
        })
        
        this.centerOffset = new Vector2(0, 0)
        this.addComponent(new Polygon(), {
            points: [
                new Vector2(-(this.pillarHeadWidth - this.pillarWidth) / 2, 0),
                new Vector2(this.pillarHeadWidth - (this.pillarHeadWidth - this.pillarWidth)/2, 0),
                new Vector2(this.pillarHeadWidth - (this.pillarHeadWidth - this.pillarWidth)/2, this.pillarHeadHeight),
                new Vector2(this.pillarWidth, this.pillarHeadHeight),
                new Vector2(this.pillarWidth, this.pillarHeight),
                new Vector2(0, this.pillarHeight),
                new Vector2(0, this.pillarHeadHeight),
                new Vector2(-(this.pillarHeadWidth - this.pillarWidth) / 2, this.pillarHeadHeight),
            ],
            fillStyle: "green",
            strokeStyle: "black",
            lineWidth: 3,
        })
    }
}