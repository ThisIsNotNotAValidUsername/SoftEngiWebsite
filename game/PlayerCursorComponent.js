class PlayerCursorComponent extends Component {
    cursorGameObjects = []
    failed = false

    start() {
        if (!SceneManager.currentScene) {
            console.error("No current scene found when trying to instantiate player cursor")
            this.failed = true
            return
        }

        // Create new Cursor GameObjects
        const squareSize = 5
        const triangleHeight = 14
        const hoverDistance = 4
        const lineWidth = 2
        const layer = "UICustom"

        let polygon = new Polygon()

        const cursorCenter = new GameObject("cursorCenter")
        cursorCenter.layer = layer
        polygon.points = [
            new Vector2(-squareSize, -squareSize),
            new Vector2(squareSize, -squareSize),
            new Vector2(squareSize, squareSize),
            new Vector2(-squareSize, squareSize),
        ]
        polygon.fillStyle = "green"
        polygon.strokeStyle = "black"
        polygon.lineWidth = lineWidth
        cursorCenter.addComponent(polygon.clone())
        cursorCenter.layer = layer
        this.cursorGameObjects.push(cursorCenter)

        const cursorUp = new GameObject("cursorUp")
        cursorUp.layer = layer
        polygon.points = [
            new Vector2(-squareSize, -(squareSize + hoverDistance)),
            new Vector2(squareSize, -(squareSize + hoverDistance)),
            new Vector2(0, -(squareSize / 2 + hoverDistance + triangleHeight)),
        ]
        polygon.fillStyle = "lightgreen"
        polygon.strokeStyle = "black"
        polygon.lineWidth = lineWidth
        cursorUp.addComponent(polygon.clone())
        cursorUp.layer = layer
        this.cursorGameObjects.push(cursorUp)

        const cursorDown = new GameObject("cursorDown")
        cursorDown.layer = layer
        polygon.points = [
            new Vector2(squareSize, (squareSize + hoverDistance)),
            new Vector2(-squareSize, (squareSize + hoverDistance)),
            new Vector2(0, (squareSize / 2 + hoverDistance + triangleHeight)),
        ]
        polygon.fillStyle = "lightgreen"
        polygon.strokeStyle = "black"
        polygon.lineWidth = lineWidth
        cursorDown.addComponent(polygon.clone())
        cursorDown.layer = layer
        this.cursorGameObjects.push(cursorDown)

        const cursorRight = new GameObject("cursorRight")
        cursorRight.layer = layer
        polygon.points = [
            new Vector2((squareSize + hoverDistance), squareSize),
            new Vector2((squareSize + hoverDistance), -squareSize),
            new Vector2((squareSize / 2 + hoverDistance + triangleHeight), 0),
        ]
        polygon.fillStyle = "lightgreen"
        polygon.strokeStyle = "black"
        polygon.lineWidth = lineWidth
        cursorRight.addComponent(polygon.clone())
        cursorRight.layer = layer
        this.cursorGameObjects.push(cursorRight)

        const cursorLeft = new GameObject("cursorLeft")
        cursorLeft.layer = layer
        polygon.points = [
            new Vector2(-(squareSize + hoverDistance), squareSize),
            new Vector2(-(squareSize + hoverDistance), -squareSize),
            new Vector2(-(squareSize / 2 + hoverDistance + triangleHeight), 0),
        ]
        polygon.fillStyle = "lightgreen"
        polygon.strokeStyle = "black"
        polygon.lineWidth = lineWidth
        cursorLeft.addComponent(polygon.clone())
        cursorLeft.layer = layer
        this.cursorGameObjects.push(cursorLeft)

        // Instantiate cursor GameObjects in the scene
        for (const cursorGameObject of this.cursorGameObjects) {
            SceneManager.currentScene.instantiate(cursorGameObject, this.transform.position, "UI")
        }
    }
    update() {
        if (this.failed) {
            console.error("Player cursor failed to initialize. Retrying...")
            this.start()
            this.failed = false
        }
        let mousePos = Camera.mainCameraMousePosition
        if (mousePos) {
            for (const cursorGameObject of this.cursorGameObjects) {
                cursorGameObject.transform.position = mousePos
            }
        }
    }
}