class UpgradeScene extends Scene {
    constructor() {
        super()
        let SceneObjectIDs = []

        SceneObjectIDs.push(GameObject.nextID)
        let timeWarperGameObject = new GameObject("TimeWarper")
        let timeWarperComponent = new Component()
        // @ts-ignore
        timeWarperComponent.start = function () {
            Time.timeScale = 0
        }
        // @ts-ignore
        timeWarperComponent.onDestroy = function () {
            Time.timeScale = 1
        }
        timeWarperGameObject.addComponent(timeWarperComponent)
        this.instantiate(timeWarperGameObject)

        // Add a semi-transparent background to darken the UpgradeScene
        SceneObjectIDs.push(GameObject.nextID)
        let background = new GameObject("UpgradeSceneBackground")
        background.addComponent(new Polygon(), {
            points: [
                new Vector2(-Engine.cameraWidth * Engine.aspectRatio, -Engine.cameraWidth / Engine.aspectRatio).add(Camera.main.transform.position),
                new Vector2(Engine.cameraWidth * Engine.aspectRatio, -Engine.cameraWidth / Engine.aspectRatio).add(Camera.main.transform.position),
                new Vector2(Engine.cameraWidth * Engine.aspectRatio, Engine.cameraWidth / Engine.aspectRatio).add(Camera.main.transform.position),
                new Vector2(-Engine.cameraWidth * Engine.aspectRatio, Engine.cameraWidth / Engine.aspectRatio).add(Camera.main.transform.position)
            ],
            fillStyle: "rgba(0, 0, 0, 0.6)"
        })
        this.instantiate(background)

        let yOffset
        let xOffset

        yOffset = -450
        // Generate 3 Upgrade Cards
        SceneObjectIDs.push(GameObject.nextID)
        this.instantiate(new UpgradeCardGameObject("player"), new Vector2(-Engine.cameraWidth/2 + 100, 0 + yOffset).add(Camera.main.transform.position))
        SceneObjectIDs.push(GameObject.nextID)
        this.instantiate(new UpgradeCardGameObject("weaponProjectile"), new Vector2(0 - (200/2), 0 + yOffset).add(Camera.main.transform.position))
        SceneObjectIDs.push(GameObject.nextID)
        this.instantiate(new UpgradeCardGameObject("weaponBeam"), new Vector2(Engine.cameraWidth/2 - (100 + 200), 0 + yOffset).add(Camera.main.transform.position))

        // Button Polygon
        let buttonPolygon = new Polygon()
        let buttonWidth = 510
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

        // Start Button
        SceneObjectIDs.push(GameObject.nextID)
        let selectUpgradeButton = new GameObject("SelectUpgradeButton")
        selectUpgradeButton.addComponent(buttonPolygon.clone())
        selectUpgradeButton.addComponent(new Collider())
        // @ts-ignore
        selectUpgradeButton.addComponent(buttonHoverComponent.clone())
        let startButtonComponent = new Component()
        // @ts-ignore
        startButtonComponent.onMouseUpAsButton = function () {
            for (const gameObject of SceneManager.getActiveScene().gameObjects) {
                if (SceneObjectIDs.includes(gameObject.id)) {
                    gameObject.destroy()
                }
            }
        }
        selectUpgradeButton.addComponent(startButtonComponent)
        let selectUpgradeButtonLabel = new TextLabel()
        selectUpgradeButtonLabel.text = "Select Upgrade"
        selectUpgradeButtonLabel.font = "60px Upheaval"
        selectUpgradeButton.addComponent(selectUpgradeButtonLabel)
        this.instantiate(selectUpgradeButton, new Vector2(-buttonWidth/2, 220).add(Camera.main.transform.position))

        // Should only allow clicking of one at a time
        // Have a confirm button that applies the upgrade and moves to the next wave
        // Pause time while the upgrade screen is up, unpausing when the confirm button is pressed
        // Use the Additive Scene functions to overlay this on top of the main scene
    }
}