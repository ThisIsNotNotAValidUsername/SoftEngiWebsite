/*
    The enemy wave manager will use EnemySpawnerGameObjects to spawn waves of enemies.
    It will accept a 'difficulty' parameter and a 'seed' parameter to generate
    random waves of a certain difficulty. The difficult will determine the number
    and types of enemies, with harder difficulties offering harder enemies.

    Variables: 
    (defaultDifficulty should do everything, these are just the things that should be increased)
    Have difficulty manager an 'enemy budget' that determines how many and what enemies are spawned
    have min waves for spawning certain enemy types

    maxEnemyDefault
    maxEnemyIncreasePerWave

    maxActiveEnemyDefault
    maxActiveEnemyIncreasePerWave

    defaultDifficulty
    difficultyIncreasePerWave
    difficultyIncreaseBossModifier (how much the difficultyIncreasePerWave increases for boss waves)

    bossWaveInterval (how many waves between boss waves)

    lootDropChanceDefault
    lootDropChanceIncreasePerWave

    scoreMultiplierDefault
    scoreMultiplierIncreasePerWave

    spawnDelayDefault
    spawnDelayDecay (how much the spawn delay decreases per wave)
    spawnDelayMinimum (the minimum spawn delay, to prevent it from becoming too fast)

    Bosses will be slightly slower insta-spawned enemies with signficant stat boosts.
    May be changed in the future, they will not cost round budget
*/


class EnemyWaveManagerGameObject extends GameObject {
    easy = {
        difficulty: 10,
        difficultyIncreasePerWave: 5,
        difficultyIncreaseBossModifier: 1.2,
        bossWaveInterval: 10,
    }
    medium = {
        difficulty: 15,
        difficultyIncreasePerWave: 8,
        difficultyIncreaseBossModifier: 1.5,
        bossWaveInterval: 8,
    }
    constructor(presetDifficulty = "easy") {
        super("EnemyWaveManagerGameObject")
        this.addComponent(new EnemyWaveManagerComponent(), {
            ...this[presetDifficulty],
        })
    }
}