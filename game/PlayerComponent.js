class PlayerComponent extends Component {
    speed = 750

    timeSinceDash = 0
    timeBetweenDash = 3
    dashDuration = 0.1
    friction = 5
    // dashDistance = 150

    // dashSpeed = this.dashDistance / this.dashDuration

    start() {
        this.rigidBody = this.gameObject.getComponent(RigidBody)
    }
    update() {
        this.timeSinceDash += Time.deltaTime
    }
    fixedUpdate() {
        if(Input.keysDownThisFrame.includes("ShiftLeft") && this.timeSinceDash >= this.timeBetweenDash) {
            this.timeSinceDash = 0
            let tempSpeed = this.speed
            this.speed = this.speed * 10
            setTimeout(() => {
                this.speed = tempSpeed
            }, this.dashDuration * 1000)
        }
        
        if(this.rigidBody) {
            if(Input.keysDown.includes("ArrowRight") || Input.keysDown.includes("KeyD")) {
                this.rigidBody.acceleration.x = this.speed
            }
            if(Input.keysDown.includes("ArrowLeft") || Input.keysDown.includes("KeyA")) {
                this.rigidBody.acceleration.x = -this.speed
            }
            if(Input.keysDown.includes("ArrowUp") || Input.keysDown.includes("KeyW")) {
                this.rigidBody.acceleration.y = -this.speed
            }
            if(Input.keysDown.includes("ArrowDown") || Input.keysDown.includes("KeyS")) {
                this.rigidBody.acceleration.y = this.speed
            }
            this.rigidBody.velocity = this.rigidBody.velocity.times(1 - (this.friction * Time.deltaTime))
        }

        // Lets the camera follow the player but the camera only moves if the
        // player moves to far from the camera

        // Not sure it fits my game well, might remove.
        // Also breaks mouse Position
        // let cameraBoundary = 100
        // if(Camera.main.transform.position.x > (this.transform.position.x + cameraBoundary)) {
        //     Camera.main.transform.position.x = this.transform.position.x + cameraBoundary
        // }
        // if (Camera.main.transform.position.x < (this.transform.position.x - cameraBoundary)) {
        //     Camera.main.transform.position.x = this.transform.position.x - cameraBoundary
        // }

        // if (Camera.main.transform.position.y > (this.transform.position.y + cameraBoundary)) {
        //     Camera.main.transform.position.y = this.transform.position.y + cameraBoundary
        // }
        // if (Camera.main.transform.position.y < (this.transform.position.y - cameraBoundary)) {
        //     Camera.main.transform.position.y = this.transform.position.y - cameraBoundary
        // }

        Camera.main.transform.position = this.transform.position
        
        // Clamping can establish a 'world border' type effect.
        // Camera.main.transform.position.x = Mathf.clamp(Camera.main.transform.position.x, 100, 300)
    }
}