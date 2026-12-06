class FlappyBirdPillarSpawnerComponent extends Component {
    pillarDistance = 300
    pillarSpeed = 500
    pillarGap = 200
    pillarGapUpperLimit = 0
    pillarGapLowerLimit = 0
    
    spawnGap = 1200
    currentSpawnGap = this.spawnGap - 200

    start() {
        this.pillarGapUpperLimit = -(Engine.cameraWidth / Engine.aspectRatio)/2 + this.pillarGap + 100
        this.pillarGapLowerLimit = (Engine.cameraWidth / Engine.aspectRatio)/2 - 100
    }
    
    update() {
        this.currentSpawnGap += this.pillarSpeed * Time.deltaTime
        if (this.currentSpawnGap >= this.spawnGap) {
            this.currentSpawnGap = 0
            const gapY = Math.random() * (this.pillarGapLowerLimit - this.pillarGapUpperLimit) + this.pillarGapUpperLimit

            // Generate the pillars
            SceneManager.currentScene.instantiate(new FlappyBirdPillarGameObject(), new Vector2(Engine.cameraWidth/2, gapY))
            const flippedPillar = new FlappyBirdPillarGameObject()
            flippedPillar.transform.rotation = Math.PI
            SceneManager.currentScene.instantiate(flippedPillar, new Vector2(Engine.cameraWidth/2 + 60, gapY - this.pillarGap))

            // Generate a point giver rectangle
            SceneManager.currentScene.instantiate(new FlappyBirdPointGameObject(), new Vector2(Engine.cameraWidth/2 + 15, -500))
        }
    }
}