// @ts-ignore is placed on various files as the editor does not understand the checks already in place

class Projectile extends Component {
    health = null
    speed = null
    damage = null
    aoe = null
    lifespan = null
    immortal = false

    lifetime = 0
    direction = new Vector2(0, 0)

    start() {
        if (this.health === null || this.speed === null || this.damage === null || this.aoe === null || this.lifespan === null) {
            console.log("Projectile component missing parameters")
            this.gameObject.destroy()
        }
    }
    update() {
        // let enemies = SceneManager.currentScene.gameObjects.filter(go => go instanceof EnemyGameObject)
        // for(const enemy of enemies) {
        //     if(Collisions.isCollisionPointGameObjectGameObject(this.gameObject, enemy)) {
        //         let enemyComponent = enemy.getComponent(EnemyComponent)
        //         // @ts-ignore
        //         enemyComponent.health -= this.damage
        //         // @ts-ignore
        //         this.health -= enemyComponent.damage
        //         if (enemyComponent.health <= 0) {
        //             enemy.destroy()
        //         }
        //     }
        // }

        this.lifetime += Time.deltaTime
        // @ts-ignore
        if(this.lifetime > this.lifespan || (this.health <= 0 && !this.immortal)) {
            this.gameObject.destroy()
        }
        
        // @ts-ignore
        this.transform.position.x += Time.deltaTime * this.speed * this.direction.x
        // @ts-ignore
        this.transform.position.y += Time.deltaTime * this.speed * this.direction.y
    }

    // Need both to work properly.
    onCollisionStay(other) {
        this.collisionFunction(other)
    }
    onCollisionEnter(other) {
        this.collisionFunction(other)
    }

    // Middle-man function so the above two can stay synchronized
    collisionFunction(other) {
        if (other instanceof EnemyGameObject) {
            let enemyComponent = other.getComponent(EnemyComponent)
            // @ts-ignore
            enemyComponent.health -= this.damage
            // @ts-ignore
            this.health -= enemyComponent.damage
        }
    }
}