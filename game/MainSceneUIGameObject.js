class MainSceneUIGameObject extends GameObject {
    constructor() {
        super("MainSceneUIGameObject")
        this.addComponent(new MainSceneUIComponent())
        this.transform.setParent(Camera.main.transform)
    }
}