class MainScene extends Scene {
    constructor() {
        super(Colors.DRYSAGE)
        // Remove the cursor
        document.body.style = "cursor: none;"

        // UI
        this.instantiate(new MainSceneUIGameObject())

        // Enemy Spawner
        this.instantiate(new EnemyWaveManagerGameObject("easy"))

        // The Player
        this.instantiate(new PlayerGameObject())

        // Admin Abilities
        this.instantiate(new AdminAbilitiesGameObject())
    }
}