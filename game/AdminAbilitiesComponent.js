class AdminAbilitiesComponent extends Component {
    // Class to just allow for some testing abilities 
    // and provide debug information
    update() {
        if(Input.keysDownThisFrame.includes("KeyP")) {
            const scene = SceneManager.currentScene
            console.log("Current Scene:", scene)

            const layers = Engine.layers
            console.log("Engine Layers:", layers)

            const collisionLayers = Engine.collisionLayers
            console.log("Engine Collision Layers:", collisionLayers)

            const mousePosition = Input.mousePosition
            console.log("Mouse Position:", mousePosition)

            if (Camera.main) {
                const sceneMousePosition = Camera.mainCameraMousePosition
                console.log("Scene Mouse Position:", sceneMousePosition)
            }
        }
    }
}