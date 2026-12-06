class PlayerPointerComponent extends Component {
    // Creates a pointer around the player that points toward the mouse cursor
    pointerGameObjects = []
    failed = false
    hoverDistance = 60

    start() {
        if(!SceneManager.currentScene) {
            console.error("No current scene found when trying to instantiate player pointer")
            this.failed = true
            return
        }

        // Create Pointer game Objects
        let polygon = new Polygon()
        const lineWidth = 3
        const xShifter = 3
        const layer = "player"

        const pointerCenter = new GameObject("pointerCenter")
        polygon.points = [
            new Vector2(0, -5),
            new Vector2(8, 20),
            new Vector2(-8, 20),
        ]
        polygon.fillStyle = "lightgreen"
        polygon.strokeStyle = "black"
        polygon.lineWidth = lineWidth
        pointerCenter.addComponent(polygon.clone())
        pointerCenter.layer = layer
        this.pointerGameObjects.push(pointerCenter)

        const pointerRight = new GameObject("pointerRight")
        polygon.points = [
            new Vector2(10 + xShifter, 12),
            new Vector2(35 + xShifter, 30),
            new Vector2(40 + xShifter, 48),
            new Vector2(30 + xShifter, 35),
            new Vector2(13 + xShifter, 20),
        ]
        polygon.fillStyle = "green"
        polygon.strokeStyle = "black"
        polygon.lineWidth = lineWidth
        pointerRight.addComponent(polygon.clone())
        pointerRight.layer = layer
        this.pointerGameObjects.push(pointerRight)

        const pointerLeft = new GameObject("pointerLeft")
        polygon.points = [
            new Vector2(-10 - xShifter, 12),
            new Vector2(-35 - xShifter, 30),
            new Vector2(-40 - xShifter, 48),
            new Vector2(-30 - xShifter, 35),
            new Vector2(-13 - xShifter, 20),
        ]
        polygon.fillStyle = "green"
        polygon.strokeStyle = "black"
        polygon.lineWidth = lineWidth
        pointerLeft.addComponent(polygon.clone())
        pointerLeft.layer = layer
        this.pointerGameObjects.push(pointerLeft)

        // Instantiate cursor GameObjects in the scene
        for (const pointerGameObject of this.pointerGameObjects) {
            SceneManager.currentScene.instantiate(pointerGameObject, this.transform.position, "UI")
        }
    }
    update() {
        if(this.failed) { 
            console.error("Player pointer failed to initialize. Retrying...")
            this.start()
            this.failed = false
        }
        let mousePos = Camera.mainCameraMousePosition

        if (mousePos) {
            let direction = mousePos.subtract(this.transform.position).normalized()
            let angle = Math.atan2(direction.y, direction.x) * 180 / Math.PI
            angle = angle + 90
            for (const pointerGameObject of this.pointerGameObjects) {
                let pointerPolygon = pointerGameObject.getComponent(Polygon)
                pointerPolygon.rotation = angle
                let position = this.transform.position.add(direction.times(this.hoverDistance))
                pointerPolygon.transform.position = position
            }
        }
    }
}