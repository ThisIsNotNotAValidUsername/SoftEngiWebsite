class Camera extends Component {
    static get main() {
        return GameObject.find("Camera")
    }

    backgroundColor = "white"

    static get mainCameraMousePosition() {
        if (!Input.mousePosition) {
            return null
        }
        if (!Camera.main) {
            return null
        }
        return Input.mousePosition.subtract(new Vector2(Engine.canvas.width / 2, Engine.canvas.height / 2)).times(1 / Engine.UIScalar).add(Camera.main.transform.position)
    }
}