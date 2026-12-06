class EnemyGameObject extends GameObject {
    static enemies = {
        "basic": {
            points: Engine.generateCirclePoints(15, 4, 45),
            health: 1,
            speed: 100,
            damage: 1,
            score: 1,
            rarity: 1,
            minWave: 1,
        },
        "fast": {
            points: Engine.generateCirclePoints(15, 3, 30),
            health: 1,
            speed: 175,
            damage: 2,
            score: 2,
            rarity: 1.5,
            minWave: 3,
        },
        "brawler": {
            points: Engine.generateCirclePoints(15, 6, 60),
            health: 10,
            speed: 80,
            damage: 1,
            score: 5,
            rarity: 2,
            minWave: 7,
        },
    }
    constructor(type = "basic") {
        super("EnemyGameObject")
        this.layer = "enemy"
        const enemies = EnemyGameObject.enemies

        const enemy = {}
        if (type === "basic") {
            this.enemy = enemies.basic
        }
        else if (type === "brawler") {
            this.enemy = enemies.brawler
        }
        else if (type === "fast") {
            this.enemy = enemies.fast
        }
        if (this.enemy === undefined) {
            console.error("Error: Enemy type '" + type + "' not found. Defaulting to 'basic'.")
            this.enemy = enemies.basic
        }

        // Components
        this.addComponent(new Collider())
        this.addComponent(new RigidBody())
        this.addComponent(new DeathEffectComponent(), {
            lineColor: {r: 255, g:0, b:0},
            lineLifetime: 0.3,
            lineLength: 8,
            lineSpeed: 70,
        })

        this.addComponent(new Polygon(), {
            points: [
                ...this.enemy.points,
            ],
            fillStyle: "red",
            strokeStyle: "black",
            lineWidth: 3,
        })

        this.addComponent(new EnemyComponent(), {
            health: this.enemy.health,
            speed:this.enemy.speed,
            damage: this.enemy.damage,
            score: this.enemy.score,
        })
    }
}