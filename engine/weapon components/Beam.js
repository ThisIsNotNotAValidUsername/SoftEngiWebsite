// @ts-ignore is placed on various files as the editor does not understand the checks already in place

class Beam extends Component {
    damage = null
    range = null
    aoe = null
    immortal = false

    direction = new Vector2(0, 0)

    frameGenerated = 0
    smallestDistance = this.range

    start() {
        if (this.range === null || this.damage === null || this.aoe === null) {
            console.log("Beam component missing parameters")
            this.gameObject.destroy()
        }
        // @ts-ignore
        this.damage = this.damage * Time.deltaTime
        this.gameObject.range = this.smallestDistance
        this.frameGenerated = Time.frameCount
    }

    update() {
        this.gameObject.range = this.range
        this.smallestDistance = this.range
    }

    // Issue occuring where the beam goes through all enemies the first frame
    
    // Need both functions to work properly
    onTriggerEnter(other) {
        this.collisionFunction(other)
    }
    onTriggerStay(other) {
        this.collisionFunction(other)
    }

    // Middle-man function so the above two can stay synchronized
    collisionFunction(other) {
        if (other instanceof EnemyGameObject) {
            let distance = this.transform.position.subtract(other.transform.position).magnitude
            // @ts-ignore
            if (distance < this.smallestDistance) {
                this.smallestDistance = distance
            }
            if (distance === this.smallestDistance) {
                // @ts-ignore
                this.gameObject.range = distance
                let otherComponent = other.getComponent(EnemyComponent)
                // @ts-ignore
                otherComponent.health -= this.damage
            }
        }
    }
}