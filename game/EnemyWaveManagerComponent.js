class EnemyWaveManagerComponent extends Component {
    difficulty
    difficultyIncreasePerWave
    difficultyIncreaseBossModifier
    bossWaveInterval

    currentBossWave = 0
    
    spawnerID
    enemyList = EnemyGameObject.enemies
    
    update() {
        const spawners = SceneManager.currentScene.gameObjects.filter(go => go instanceof EnemySpawnerGameObject)
        let spawner
        for (let InstancedSpawner of spawners) {
            if (InstancedSpawner.id == this.spawnerID) {
                spawner = InstancedSpawner
                break
            }
        }

        // Proc upgrade Scene if there are no spawners
        // pass

        if (!spawner) {
            // Increment wavecount
            Globals.currentWave++

            // Increment Difficulty
            if (Globals.currentWave != 1) 
                this.difficulty += this.difficultyIncreasePerWave

            // Check if boss wave
            if (Globals.currentWave % this.bossWaveInterval === 0) {
                this.difficultyIncreasePerWave *= this.difficultyIncreaseBossModifier
                this.currentBossWave++
            }

            // Increases by 0.2 per difficulty, capping at 100
            const maxEnemies = this.difficulty * 0.1 > 100 ? 100 : Math.max(1, Math.floor(this.difficulty * 0.2))

            // Waves spawn faster at a rate of 0.001 seconds per difficulty
            // Minimum interval of 0.05
            const spawnInterval = 1 - (this.difficulty * 0.001) > 0.05 ? 1 - (this.difficulty * 0.001) : 0.05

            // Randomly generate the enemies in a wave
            let enemyCount = {}

            // Let score determine the weight of an enemy
            // Also let score determine the cost of an enemy
            // The budget is the difficulty
            let budget = this.difficulty
            let enemyTypes = Object.keys(this.enemyList)

            // Generate a dictionary with enemy types and their chance of spawning
            let enemyWeights = {}
            let totalWeight = 0
            for (let enemyType of enemyTypes) {
                // Skip an enemy type of the current wave is less than the enemy's minimum wave
                if (Globals.currentWave < this.enemyList[enemyType].minWave) {
                    break
                }
                enemyWeights[enemyType] = this.enemyList[enemyType].score / this.enemyList[enemyType].rarity
                totalWeight += enemyWeights[enemyType]
            }

            // Allocate budget to spawning various enemy types
            while (budget > 0) {
                const random = Math.random() * totalWeight
                let cumulative = 0
                for (let enemyType of enemyTypes) {
                    cumulative += enemyWeights[enemyType]
                    if (random < cumulative) {
                        if (this.enemyList[enemyType].score > budget) {
                            totalWeight -= enemyWeights[enemyType]
                            break
                        }
                        if (!enemyCount[enemyType]) {
                            enemyCount[enemyType] = 0
                        }
                        enemyCount[enemyType]++
                        budget -= this.enemyList[enemyType].score
                        break
                    }
                }
            }

            // Issue: Ths spawner is not connected to the in-world one meaning
            // When it dies it does not update this component, not creating a new spawner
            // @ts-ignore
            const spawner = new EnemySpawnerGameObject(maxEnemies, spawnInterval, enemyCount)
            // console.log(`Spawner ID: ${this.spawnerID}`)
            instantiate(spawner)
            this.spawnerID = spawner.id

            // Proc Upgrade Scene
            SceneManager.loadScene(UpgradeScene, true)
        }
    }
}