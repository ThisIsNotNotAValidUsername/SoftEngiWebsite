class Engine {
    static canvas
    static ctx

    static lastTimestamp

    static layers = ["default", "UI", "transformedUI"]

    static collisionLayers = []

    static aspectRatio

    static letterBoxWidth = 0
    static letterBoxHeight = 0

    static cameraWidth = 2000

    static UIScalar

    static start(options) {
        if(options) {
            if(options.layers) {
                Engine.layers.push(...options.layers)
            }
            if(options.collisionLayers) {
                Engine.collisionLayers.push(...options.collisionLayers)
            }
            Engine.aspectRatio = options.aspectRatio
            Engine.cameraWidth = options.cameraWidth ?? 2000
        }

        Engine.canvas = document.querySelector("#canv")
        Engine.ctx = Engine.canvas.getContext("2d")

        addEventListener("keydown", Input.keyDown)
        addEventListener("keyup", Input.keyUp)
        addEventListener("mousemove", Input.mouseMove)
        addEventListener("mousedown", Input.mouseDown)
        addEventListener("mouseup", Input.mouseUp)
        addEventListener("contextmenu", e=>e.preventDefault())

        // @ts-ignore
        Engine.gameLoop(undefined)
    }

    /**
     * 
     * @param {Number} time 
     */
    static gameLoop(time) {
        // console.log(time)
        if (Engine.lastTimestamp){
            const diff = time - Engine.lastTimestamp
            const diffInSeconds = diff / 1000
            Time.deltaTime = diffInSeconds * Time.timeScale
            Engine.lastTimestamp = time
        }
        else {
            Engine.lastTimestamp = time
        }
        // Actual game loop
        Engine.update()
        Engine.draw()

        Input.update()
        Time.update()
        SceneManager.update()

        // Request to call the game loop again
        requestAnimationFrame(Engine.gameLoop)
    }

    static update() {
        Engine.UIScalar = (Engine.canvas.width - Engine.letterBoxWidth) / Engine.cameraWidth
        if(SceneManager.getActiveScene()) SceneManager.getActiveScene().update()
    }

    static draw() {
        Engine.canvas.width = window.innerWidth
        Engine.canvas.height = window.innerHeight
        if (SceneManager.getActiveScene()) SceneManager.getActiveScene().draw(Engine.ctx)
    }

    // Circle Generator function
    static generateCirclePoints(radius, numPoints, rotation = 0) {
        if (numPoints < 3) {
            console.log("Circle Generator: numPoints must be at least 3")
            return []
        }
        // Conversion to Degrees
        rotation = rotation * Math.PI / 180

        let points = []
        for(let i = 0; i < numPoints; i++) {
            let angle = (2 * Math.PI / numPoints * i) + rotation
            let point = new Vector2(Math.cos(angle), Math.sin(angle))
            point = point.times(radius)
            points.push(point)
        }
        return points
    }

    //Experimental Curve Function
    static generateCurveLinePoints(cX, cY, nX, nY, curveEffect, smoothness, flip = false) {
        let points = []
        
        // Program
        let dX = cX - nX
        let dY = cY - nY

        for (let i = 0; i <= smoothness; i++) {
            let t = i / smoothness
            let curvedT
            
            if (flip) {
                curvedT = 1 - (1 - t) ** curveEffect
            } 
            else {
                curvedT = t ** curveEffect
            }

            let x = cX - dX * curvedT
            let y = cY - dY * t
            
            points.push(new Vector2(x, y))
        }
        return points
    }
}