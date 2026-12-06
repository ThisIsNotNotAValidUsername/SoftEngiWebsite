class TitleScene extends Scene {
    constructor() {
        super(Colors.BLUESLATE)
        // Generate a title screen using various components.
        // Check out the Upheaval font

        // Look into having various UI component variables update so they are re-drawn correctly.
        // Might need to re-calculate the polygons every frame in the update() function?
        // Have everything in a single gameObject so only that
        // gameObject needs to be centered?

        let yStep = window.innerHeight / 10
        if (yStep > 50) yStep = 50
        let xStep = window.innerWidth / 10
        if (xStep > 50) xStep = 50

        // Global variables for moving the title screen elements
        // Originally used for proper resizing, but is now defunct with new game engine updates
        let xObjectOffset = 0
        let yObjectOffset = 0

        // Offsets for moving polygons
        let xOffset = 0
        let yOffset = 0

        // Title Text
        let titleText = new GameObject()
        let titleLabel = new TextLabel()
        titleLabel.text = "Horde Shooter"
        titleLabel.font = "120px Upheaval"
        titleLabel.strokeStyle = "black"
        titleLabel.lineWidth = 4
        titleLabel.fillStyle = Colors.PARCHMENT
        titleText.addComponent(titleLabel)
        let titleTextPolygon = new Polygon()
        let titleWidth = 900
        let titleHeight = 15
        yOffset = 10
        titleTextPolygon.points = [
            new Vector2(0, 0 + yOffset),
            new Vector2(0, titleHeight + yOffset),
            new Vector2(titleWidth, titleHeight + yOffset),
            new Vector2(titleWidth, 0 + yOffset),
            new Vector2(0, 0 + yOffset)
        ]
        titleTextPolygon.lineWidth = 4
        titleTextPolygon.strokeStyle = "black"
        titleTextPolygon.fillStyle = Colors.MUTEDTEAL
        titleText.addComponent(titleTextPolygon)
        this.instantiate(titleText, new Vector2(xObjectOffset - titleWidth / 2, yObjectOffset - 7 * yStep))

        // Button Polygon
        let buttonPolygon = new Polygon()
        let buttonWidth = 500
        xOffset = -20
        yOffset = -70
        buttonPolygon.points = [
            new Vector2(0 + xOffset, 0 + yOffset),
            new Vector2(buttonWidth + xOffset, 0 + yOffset),
            new Vector2(buttonWidth + xOffset, 100 + yOffset),
            new Vector2(0 + xOffset, 100 + yOffset),
            new Vector2(0 + xOffset, 0 + yOffset)
        ]
        buttonWidth = buttonWidth + 2 * xOffset
        buttonPolygon.fillStyle = Colors.PARCHMENT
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
        let startButton = new GameObject()
        startButton.addComponent(buttonPolygon.clone())
        startButton.addComponent(new Collider())
        // @ts-ignore
        startButton.addComponent(buttonHoverComponent.clone())
        let startButtonComponent = new Component()
        // @ts-ignore
        startButtonComponent.onMouseUpAsButton = function () {
            SceneManager.loadScene(MainScene)
        }
        // @ts-ignore
        startButtonComponent.update = function () {
            this.gameObject.transform.position = new Vector2(xObjectOffset - buttonWidth/2, yObjectOffset - 2 * yStep)
        }
        startButton.addComponent(startButtonComponent)
        let startButtonLabel = new TextLabel()
        startButtonLabel.text = "Start Game"
        startButtonLabel.font = "80px Upheaval"
        startButton.addComponent(startButtonLabel)
        this.instantiate(startButton, new Vector2(xObjectOffset - buttonWidth/2, yObjectOffset - 2 * yStep))

        // Continue Button
        let continueButton = new GameObject()
        continueButton.addComponent(buttonPolygon.clone())
        continueButton.addComponent(new Collider())
        // @ts-ignore
        continueButton.addComponent(buttonHoverComponent.clone())
        let continueButtonComponent = new Component()
        // @ts-ignore
        continueButtonComponent.update = function () {
            this.gameObject.transform.position = new Vector2(xObjectOffset - buttonWidth / 2, yObjectOffset + 1 * yStep)
        }
        continueButton.addComponent(continueButtonComponent)
        let continueButtonLabel = new TextLabel()
        continueButtonLabel.text = "Continue"
        continueButtonLabel.font = "80px Upheaval"
        continueButton.addComponent(continueButtonLabel)
        this.instantiate(continueButton, new Vector2(xObjectOffset - buttonWidth / 2, yObjectOffset + 1 * yStep))

        // Glossary Button (Opens up a glossary of game terms and mechanics. Also includes enemies and upgrades)
        let glossaryButton = new GameObject()
        glossaryButton.addComponent(buttonPolygon.clone())
        glossaryButton.addComponent(new Collider())
        // @ts-ignore
        glossaryButton.addComponent(buttonHoverComponent.clone())
        let glossaryButtonComponent = new Component()
        // @ts-ignore
        glossaryButtonComponent.update = function () {
            this.gameObject.transform.position = new Vector2(xObjectOffset - buttonWidth / 2, yObjectOffset + 4 * yStep)
        }
        glossaryButton.addComponent(glossaryButtonComponent)
        let glossaryButtonLabel = new TextLabel()
        glossaryButtonLabel.text = "Glossary"
        glossaryButtonLabel.font = "80px Upheaval"
        glossaryButton.addComponent(glossaryButtonLabel)
        this.instantiate(glossaryButton, new Vector2(xObjectOffset - buttonWidth / 2, yObjectOffset + 4 * yStep))

        // Add the Admin Tools
        this.instantiate(new AdminAbilitiesGameObject())
    }
}