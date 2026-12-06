class AdminAbilitiesGameObject extends GameObject {
    constructor() {
        super("AdminAbilitiesGameObject")
        this.addComponent(new AdminAbilitiesComponent())
    }
}