class FlappyBirdMainScene extends Scene {
    constructor() {
        super()
        /*
            Order determines rendering order (lower orders render first, higher orders render on top)
            0 - Background
            1 - World
            2 - UI
        */
        // Generate Background GameObjects
        this.instantiate(new FlappyBirdPillarSpawnerGameObject())


        // The Player
        this.instantiate(new FlappyBirdGameObject(), new Vector2(-400, -750))

        // Points holder
        let pointsLabel = new GameObject("PointsLabel")
        let pointsLabelUpdater = new Component()
        // @ts-ignore
        pointsLabelUpdater.update = function () {
            this.gameObject.getComponent(TextLabel).text = "Points: " + FlappyBirdGlobals.points
        }
        pointsLabel.addComponent(pointsLabelUpdater)
        pointsLabel.layer = "CustomUI"
        let pointsLabelText = new TextLabel()
        pointsLabelText.text = "Points: " + FlappyBirdGlobals.points
        pointsLabelText.font = "60px Upheaval"
        pointsLabelText.fillStyle = "black"
        pointsLabel.addComponent(pointsLabelText)
        this.instantiate(pointsLabel, new Vector2(-490, -450))

        // High Score holder
        let highScoreLabel = new GameObject("highScoreLabel")
        highScoreLabel.layer = "CustomUI"
        let highScoreLabelText = new TextLabel()
        highScoreLabelText.text = "High Score: " + FlappyBirdGlobals.highScore
        highScoreLabelText.font = "60px Upheaval"
        highScoreLabelText.fillStyle = "black"
        highScoreLabel.addComponent(highScoreLabelText)
        this.instantiate(highScoreLabel, new Vector2(100, -450))
    }
}