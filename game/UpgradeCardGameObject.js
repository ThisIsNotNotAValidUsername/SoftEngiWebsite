class UpgradeCardGameObject extends GameObject {
    cardHeight = 350
    cardWidth = 200

    constructor(upgradeType) {
        super("UpgradeCardGameObject")
        this.layer = "default"
        this.addComponent(new Polygon(), {
            points: [
                new Vector2(0, 0),
                new Vector2(this.cardWidth, 0),
                new Vector2(this.cardWidth, this.cardHeight),
                new Vector2(0, this.cardHeight)
            ],
            fillStyle: Colors.MINTCREAM,
            strokeStyle: "Black",
            lineWidth: 10
        })

        console.log(upgradeType)
        this.addComponent(new UpgradeCardComponent(), {
            upgradeType: upgradeType
        })
    }
}