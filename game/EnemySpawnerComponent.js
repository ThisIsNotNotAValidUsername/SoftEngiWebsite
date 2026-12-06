class EnemySpawnerComponent extends Component {
    maxEnemies = 0
    roundEnemies = 0
    currentEnemies = 0

    spawnInterval = 1
    spawnTimer = 0

    // Grace period after killing an enemy while at the enemy cap
    graceSpawnTimer = 0
    graceSpawnInterval = 0.5

    // Dictionary of enemy types and the amount of each that should be spawned in a round, E.G. {"basic": 10, "elite": 5}
    enemyCount = {}

    update() {
        if (this.currentEnemies < this.maxEnemies) 
            this.spawnTimer += Time.deltaTime

        // Grab enemies and fill a dictionary with the count of each type of enemy
        // Maybe change it later so that they are added into the dictionary upon spawn and removed upon death so that performance is better?
        let enemies = SceneManager.currentScene.gameObjects.filter(go => go instanceof EnemyGameObject)
        this.currentEnemies = enemies.length

        // Causes issue if placed at the bottom
        // If there are no enemies and you spawned the last enemey, it consider the round completed
        if (this.roundEnemies <= 0 && this.currentEnemies <= 0) {
            console.log("Round Complete!")
            this.gameObject.destroy()
        }

        if (this.spawnTimer >= this.spawnInterval && this.currentEnemies < this.maxEnemies && this.roundEnemies > 0) {
            this.spawnTimer = 0

            let player = SceneManager.currentScene.gameObjects.find(go => go instanceof PlayerGameObject)
            let playerPosition = player.transform.position

            // Random position at least 100 pixels away from the player
            let x = Math.random() * 300 + 100
            if (Math.random() < 0.5) x = -x
            let y = Math.random() * 300 + 100
            if (Math.random() < 0.5) y = -y

            x = x + playerPosition.x
            y = y + playerPosition.y

            let spawnPosition = new Vector2(x, y)

            // Spawn an enemy with a random type based on the count of each enemy type E.G. 10 basic and 5 elite, then there is a 66% chance to spawn a basic enemy and a 33% chance to spawn an elite enemy

            // This doesn't work, base it off enemyCount{}
            // Loop through enemyCount to get total enemies
            let totalEnemies = 0
            for (let count of Object.values(this.enemyCount)) {
                totalEnemies += count
            }
            let random = Math.random() * totalEnemies

            // Loop through the dictionary with a "cumulative" variable, spawning the enemy type when the random number is less than the cumulative variable, then break the loop
            let cumulative = 0
            let enemyTypeToSpawn = null
            for (let [type, count] of Object.entries(this.enemyCount)) {
                cumulative += count
                if (random < cumulative) {
                    enemyTypeToSpawn = type
                    this.enemyCount[type]-- // Decrement the count of the spawned enemy type in the dictionary
                    break
                }
            }

            // @ts-ignore
            let enemyObjectToSpawn = new EnemyGameObject(enemyTypeToSpawn)
            SceneManager.currentScene.instantiate(enemyObjectToSpawn, spawnPosition)
            this.roundEnemies--
        }

    }
}