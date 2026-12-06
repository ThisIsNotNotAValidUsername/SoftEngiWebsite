class EnemySpawnerGameObject extends GameObject {
    constructor(maxEnemies = 5, spawnInterval = 1, enemyCount = {"basic": 5}) {
        super("EnemySpawnerGameObject")
        this.maxEnemies = maxEnemies
        this.enemyCount = enemyCount
        if (typeof this.enemyCount !== "object") {
            console.error("Error: enemyCount should be a dictionary")
        }
        this.roundEnemies = 0
        for (const count of Object.values(this.enemyCount)) {
            this.roundEnemies += count
        }
        this.spawnInterval = spawnInterval
        this.addComponent(new EnemySpawnerComponent(), {
                maxEnemies: this.maxEnemies,
                roundEnemies: this.roundEnemies,
                spawnInterval: this.spawnInterval,
                enemyCount: this.enemyCount,
        })
    }
}