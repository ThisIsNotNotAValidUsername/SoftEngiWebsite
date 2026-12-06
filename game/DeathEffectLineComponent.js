class DeathEffectLineComponent extends Component {
    direction = new Vector2()
    lineColor = {r: 255, g: 0, b: 0}

    timeSinceSpawn = 0
    timeToLive = 0.35

    start() {
        this.timeToLive = this.timeToLive
    }
    update() {
        this.timeSinceSpawn += Time.deltaTime
        if(this.timeSinceSpawn > this.timeToLive) {
            this.gameObject.destroy()
        }

        this.transform.position.x += Time.deltaTime * this.direction.x
        this.transform.position.y += Time.deltaTime * this.direction.y

        // Fade out over time
        let polygon = this.gameObject.components.find(c => c instanceof Polygon)
        if(polygon) {
            let alpha = 1 - (this.timeSinceSpawn / this.timeToLive)
            polygon.strokeStyle = `rgba(${this.lineColor.r}, ${this.lineColor.g}, ${this.lineColor.b}, ${alpha})`
        }
    }
}