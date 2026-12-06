class DeathEffectLineGameObject extends GameObject {
    constructor(direction, color, timeToLive) {
        super("DeathEffectLineGameObject")
        this.direction = direction
        this.color = color
        this.timeToLive = timeToLive
        this.addComponent(new DeathEffectLineComponent(), {
            direction: this.direction,
            lineColor: this.color,
            timeToLive: this.timeToLive,
        })
    }
}