class FlappyBirdComponent extends Component {
    gravity = 800
    flapStrength = 300
    maxFallSpeed = 600
    maxRiseSpeed = 800

    hasJumped = false

    start() {
        this.rigidBody = this.gameObject.getComponent(RigidBody)
        this.rigidBody.gravity = new Vector2(0, this.gravity)
    }

    update() {
        if ((Input.keysDown.includes("Space") || Input.keysDown.includes("ArrowUp")) && !this.hasJumped) {
            this.hasJumped = true
            this.rigidBody.velocity.y = -this.flapStrength
        }

        if (!Input.keysDown.includes("Space") && !Input.keysDown.includes("ArrowUp")) {
            this.hasJumped = false
        }

        // Apply gravity to the vertical velocity, and throttle it to the max fall speed and max rise speed
        this.rigidBody.acceleration.y -= this.gravity * Time.deltaTime

        // Ensure the player doesn't go below the bottom of the canvas
        if (this.transform.position.y > (Engine.cameraWidth / Engine.aspectRatio)/2 - this.gameObject.centerOffset.y) {
            this.transform.position.y = (Engine.cameraWidth / Engine.aspectRatio)/2 - this.gameObject.centerOffset.y
            this.rigidBody.velocity.y = 0
            SceneManager.currentScene.instantiate(new FlappyBirdEndGameObject())
        }

        // Ensure the player doesn't go above the top of the canvas
        if (this.transform.position.y < -((Engine.cameraWidth / Engine.aspectRatio)/2 + this.gameObject.centerOffset.y)) {
            this.transform.position.y = -(Engine.cameraWidth / Engine.aspectRatio/2 + this.gameObject.centerOffset.y)
            this.rigidBody.velocity.y = 0
        }

        this.rigidBody.velocity.y = Math.max(Math.min(this.rigidBody.velocity.y, this.maxRiseSpeed), -this.maxFallSpeed)
    }

    onTriggerEnter(other, mtv) {
        if (other instanceof FlappyBirdPillarGameObject) {
            SceneManager.currentScene.instantiate(new FlappyBirdEndGameObject())
            console.log("Collided with pillar")
        }
    }
}