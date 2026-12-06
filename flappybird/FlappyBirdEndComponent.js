class FlappyBirdEndComponent extends Component {
    start() {
        Time.timeScale = 0
        console.log("Game Over")
        // Add a semi-transparent background to darken the UpgradeScene
        let background = new GameObject("EndSceneBackground")
        background.layer = "CustomUI"
        background.addComponent(new Polygon(), {
            points: [
                new Vector2(-Engine.cameraWidth * Engine.aspectRatio, -Engine.cameraWidth / Engine.aspectRatio).add(Camera.main.transform.position),
                new Vector2(Engine.cameraWidth * Engine.aspectRatio, -Engine.cameraWidth / Engine.aspectRatio).add(Camera.main.transform.position),
                new Vector2(Engine.cameraWidth * Engine.aspectRatio, Engine.cameraWidth / Engine.aspectRatio).add(Camera.main.transform.position),
                new Vector2(-Engine.cameraWidth * Engine.aspectRatio, Engine.cameraWidth / Engine.aspectRatio).add(Camera.main.transform.position)
            ],
            fillStyle: "rgba(0, 0, 0, 0.6)"
        })
        SceneManager.currentScene.instantiate(background)

        // Points label
        let pointsLabel = new GameObject("PointsLabel")
        pointsLabel.layer = "CustomUI"
        let pointsLabelText = new TextLabel()
        pointsLabelText.text = "Points: " + FlappyBirdGlobals.points
        pointsLabelText.font = "60px Upheaval"
        pointsLabelText.fillStyle = "white"
        pointsLabel.addComponent(pointsLabelText)
        SceneManager.currentScene.instantiate(pointsLabel, new Vector2(-100, -100).add(Camera.main.transform.position))

        // High Score label
        let highScoreLabel = new GameObject("HighScoreLabel")
        highScoreLabel.layer = "CustomUI"
        let highScoreLabelText = new TextLabel()
        highScoreLabelText.text = "High Score: " + FlappyBirdGlobals.highScore
        highScoreLabelText.font = "60px Upheaval"
        highScoreLabelText.fillStyle = "white"
        highScoreLabel.addComponent(highScoreLabelText)
        SceneManager.currentScene.instantiate(highScoreLabel, new Vector2(-160, 0).add(Camera.main.transform.position))

        // Update high score if necessary
        if (FlappyBirdGlobals.points > FlappyBirdGlobals.highScore) {
            FlappyBirdGlobals.highScore = FlappyBirdGlobals.points
        }

        // Update the player's high score in the backend
        if (user) {
            updatePlayerHighScore(user, FlappyBirdGlobals.highScore)
                .then(updatedPlayer => {
                    console.log("Player high score updated:", updatedPlayer);
                }
                )
                .catch(error => {
                    console.error("Error updating player high score:", error);
                }
            );
        }

        let yOffset = 0
        let xOffset = 0

        // Button Polygon
        let buttonPolygon = new Polygon()
        let buttonWidth = 360
        xOffset = -15
        yOffset = -47
        buttonPolygon.points = [
            new Vector2(0 + xOffset, 0 + yOffset),
            new Vector2(buttonWidth + xOffset, 0 + yOffset),
            new Vector2(buttonWidth + xOffset, 60 + yOffset),
            new Vector2(0 + xOffset, 60 + yOffset),
            new Vector2(0 + xOffset, 0 + yOffset)
        ]
        buttonWidth = buttonWidth + 2 * xOffset
        buttonPolygon.fillStyle = Colors.MINTCREAM
        buttonPolygon.strokeStyle = "black"
        buttonPolygon.lineWidth = 10

        // Button On-Hover Effect
        let buttonHoverComponent = new Component()
        // @ts-ignore
        buttonHoverComponent.wasClicked = false
        // @ts-ignore
        buttonHoverComponent.onMouseOver = function () {
            // @ts-ignore
            if (!this.wasClicked) this.gameObject.getComponent(Polygon).fillStyle = "rgb(80, 250, 80)"
        }
        // @ts-ignore
        buttonHoverComponent.onMouseDown = function () {
            // @ts-ignore
            this.gameObject.getComponent(Polygon).fillStyle = "rgb(50, 200, 50)"
            this.wasClicked = true
        }
        // @ts-ignore
        buttonHoverComponent.onMouseUp = function () {
            this.wasClicked = false
        }
        // @ts-ignore
        buttonHoverComponent.onMouseExit = function () {
            // @ts-ignore
            this.gameObject.getComponent(Polygon).fillStyle = buttonPolygon.fillStyle
            this.wasClicked = false
        }
        // @ts-ignore
        buttonHoverComponent.clone = function () {
            let newComponent = new Component()
            // @ts-ignore
            newComponent.onMouseOver = this.onMouseOver
            // @ts-ignore
            newComponent.onMouseExit = this.onMouseExit
            // @ts-ignore
            newComponent.onMouseDown = this.onMouseDown
            // @ts-ignore
            newComponent.onMouseUp = this.onMouseUp
            return newComponent
        }

        // End Button
        let selectUpgradeButton = new GameObject("RestartButton")
        selectUpgradeButton.layer = "CustomUI"
        selectUpgradeButton.addComponent(buttonPolygon.clone())
        selectUpgradeButton.addComponent(new Collider())
        // @ts-ignore
        selectUpgradeButton.addComponent(buttonHoverComponent.clone())
        let startButtonComponent = new Component()
        // @ts-ignore
        startButtonComponent.onMouseUpAsButton = function () {
            console.log("Restarting Game")
            FlappyBirdGlobals.points = 0
            Time.timeScale = 1
            SceneManager.currentScene = new FlappyBirdMainScene()
        }
        selectUpgradeButton.addComponent(startButtonComponent)
        let selectUpgradeButtonLabel = new TextLabel()
        selectUpgradeButtonLabel.text = "Restart Game"
        selectUpgradeButtonLabel.font = "60px Upheaval"
        selectUpgradeButton.addComponent(selectUpgradeButtonLabel)
        SceneManager.currentScene.instantiate(selectUpgradeButton, new Vector2(-buttonWidth / 2, 100).add(Camera.main.transform.position))
    }

    update() {
    }
}