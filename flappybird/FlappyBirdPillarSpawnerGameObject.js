class FlappyBirdPillarSpawnerGameObject extends GameObject {
    constructor() {
        super("FlappyBirdPillarSpawnerGameObject")
        this.addComponent(new FlappyBirdPillarSpawnerComponent())
    }
}