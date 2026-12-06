class DeathEffectComponent extends Component {
    lineSpeed = 100
    lineLifetime = 0.35
    lineColor = {r: 255, g: 0, b: 0}
    lineLength = 10
    lineWidth = 1
    
    clone() {
        let defc = new DeathEffectComponent()
        defc.lineSpeed = this.lineSpeed
        defc.lineLifetime = this.lineLifetime
        defc.lineColor = this.lineColor
        defc.lineLength = this.lineLength
        defc.lineWidth = this.lineWidth
        return defc
    }

    onDestroy() {
        for(let i = 0; i < 11; i++) {
            let angle = (360/10 * i)

            let direction = new Vector2(Math.cos(angle) * this.lineSpeed, Math.sin(angle) * this.lineSpeed)
            let line = new DeathEffectLineGameObject(direction, this.lineColor, this.lineLifetime)
            line.timeToLive = 0
            let polygon = new Polygon()
            polygon.points = [
                new Vector2(0, 0),
                new Vector2(Math.cos(angle) * this.lineLength, Math.sin(angle) * this.lineLength)
            ]
            polygon.strokeStyle = `rgb(${this.lineColor.r}, ${this.lineColor.g}, ${this.lineColor.b})`
            polygon.lineWidth = this.lineWidth
            line.addComponent(polygon)
            let spawnPos = this.transform.position.clone()
            if(this.gameObject.centerOffset) spawnPos = spawnPos.add(this.gameObject.centerOffset)
            instantiate(line, spawnPos)
        }
    } 
}