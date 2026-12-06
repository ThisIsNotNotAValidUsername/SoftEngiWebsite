class EnemyComponent extends Component {
    speed = 100
    health = 1
    cooldown = 1
    damage = 1
    score = 1

    start() {
        this.rigidBody = this.gameObject.getComponent(RigidBody)
    }
    update() {
        // Move toward player
        let player = SceneManager.currentScene.gameObjects.find(go => go instanceof PlayerGameObject)
        if (player) {
            let directionToPlayer = player.transform.position.subtract(this.gameObject.transform.position)
            directionToPlayer = directionToPlayer
            directionToPlayer = directionToPlayer.normalized()
            this.direction = directionToPlayer
        }

        if(this.health <= 0) {
            this.gameObject.destroy()
        }

        this.transform.position.x += Time.deltaTime * this.speed * this.direction.x
        this.transform.position.y += Time.deltaTime * this.speed * this.direction.y
    }
    onCollisionStay(other, mtv) {
        if(other instanceof PlayerGameObject) {
            this.health -= 1
        }
    }
    onDestroy() {
        Globals.score += this.score
        Globals.kills += 1
    }
}