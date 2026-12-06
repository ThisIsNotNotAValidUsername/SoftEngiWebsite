class Weapon2 {
    constructor(options = {}) {
        this.health = options.health ? options.health: 1
        this.layer = options.layer ? options.layer : "default"
        this.cooldown = options.cooldown ? options.cooldown : 1
        this.magazine = options.magazine ? options.magazine : 10
        this.range = options.range ? options.range : 100
        this.speed = options.speed ? options.speed : 100
        this.damage = options.damage ? options.damage : 1
        this.aoe = options.aoe ? options.aoe : 0
        this.velocity = options.velocity ? options.velocity : new Vector2(0, 0)
    }
}

class Projectile2 extends Weapon2 {
    constructor(options = {}) {
        super(options)
    }
}

class Beam2 extends Weapon2 {
    constructor(options = {}) {
        super(options)
    }
}

class Weapon extends Component {
    timeSinceLastFire = 0

    health = 1
    layer = "default"

    // On beam weapons this affects ammo regeneration speed
    cooldown = 1

    // Only used for the beam, determines how long the can be fired after firing
    // Maybe implement as a 'charge' system for projectiles?
    magazine = null
    // Used for turning off ammo regeneration when firing
    firing = false
    ammo = 0

    range = 100
    speed = 100
    damage = 1
    aoe = 0
    weaponType = "projectile"
    polygon = null
    deathEffect = null

    lifespan = this.range / this.speed
    immortal = false

    // Used for weapons that need to modify a 'projectile' after firing, such as the beam
    weaponObject = null

    overHeated = false
    // Weapon Assumptions
    // Projectile: High pierce / damage, possibly with special effects
    // Beam: Very high attackspeed but no pierce, might need CD to be 0?
    // Orbit: A projectile that orbits the player, range determines its orbit radius
    start() {
        if (this.polygon === null && this.weaponType != "beam") {
            console.error("Weapon component missing polygon")
        }
    }

    fire() {
        if (this.weaponType === "projectile" && this.timeSinceLastFire >= this.cooldown) {
            let projectile = new GameObject()
            projectile.layer = this.layer
            if (this.deathEffect) { 
                // @ts-ignore
                projectile.addComponent(this.deathEffect.clone())
            }

            // Add a method for Components to add a large amount of information at the beginning?
            // @ts-ignore
            projectile.addComponent(this.polygon.clone())
            projectile.addComponent(new Collider())
            let projectileComponent = new Projectile()
            // @ts-ignore
            projectileComponent.health = this.health
            // @ts-ignore
            projectileComponent.speed = this.speed
            // @ts-ignore
            projectileComponent.damage = this.damage
            // @ts-ignore
            projectileComponent.aoe = this.aoe
            // @ts-ignore
            projectileComponent.lifespan = this.lifespan
            projectileComponent.immortal = this.immortal

            // Calculate the direction from the player to the mouse position
            // And spawn a new projectile going in that direction
            let mousePos = null
            if(Camera){
                mousePos = Camera.mainCameraMousePosition
            }
            else {
                mousePos = Input.mousePosition
            }
            const shooterPos = this.transform.position
            if (mousePos) {
                const direction = mousePos.subtract(shooterPos).normalized()
                projectileComponent.direction = direction

                const hoverDistance = direction.times(50)

                let spawnPos = this.transform.position.clone().add(hoverDistance)

                projectile.addComponent(projectileComponent)
                instantiate(projectile, spawnPos)
            }
            else {
                console.log("Mouse position not found, cannot fire projectile")
                projectile.destroy()
            }
            this.timeSinceLastFire = 0
        }
        if (this.weaponType === "beam" && this.ammo >= 0 && this.overHeated == false) {
            this.firing = true

            // Creates a new beam if one doesn't already exists
            let mousePos = null
            if (Camera) mousePos = Camera.mainCameraMousePosition
            else mousePos = Input.mousePosition
            const shooterPos = this.transform.position
            let direction = new Vector2(0, 0)

            if(mousePos) direction = mousePos.subtract(shooterPos).normalized()
            else {
                console.log("Mouse position not found, cannot fire beam")
                // @ts-ignore
                this.weaponObject?.destroy()
                this.weaponObject = null
                return
            }
            
            if(mousePos) {
                let polygon = new Polygon()
                
                if(this.weaponObject) {
                    let xOffset = 40
                    let yOffset = -5
                    // @ts-ignore
                    polygon.points = [
                        new Vector2(0 + xOffset, 0 + yOffset),
                        // @ts-ignore
                        new Vector2(this.weaponObject.range, 0 + yOffset),
                        // @ts-ignore
                        new Vector2(this.weaponObject.range, 10 + yOffset),
                        new Vector2(0 + xOffset, 10 + yOffset),
                        new Vector2(0 + xOffset, 0 + yOffset),
                    ]
                    for (let point of polygon.points) {
                        const angle = Math.atan2(direction.y, direction.x)
                        const rotatedPoint = new Vector2(
                            point.x * Math.cos(angle) - point.y * Math.sin(angle),
                            point.x * Math.sin(angle) + point.y * Math.cos(angle)
                        )
                        point.x = rotatedPoint.x
                        point.y = rotatedPoint.y
                    }
                    // @ts-ignore
                    this.weaponObject.getComponent(Polygon).points = polygon.points
                    // @ts-ignore
                    this.weaponObject.transform.position = this.transform.position
                }
                if(!this.weaponObject) {
                    // @ts-ignore
                    this.weaponObject = new GameObject()
                    // @ts-ignore
                    this.weaponObject.layer = this.layer
                    // @ts-ignore
                    this.weaponObject.addComponent(new Collider(), {isTrigger: true})
                    // @ts-ignore
                    this.weaponObject.range = this.range
                    let beamComponent = new Beam()
                    // @ts-ignore
                    beamComponent.damage = this.damage
                    // @ts-ignore
                    beamComponent.aoe = this.aoe
                    // @ts-ignore
                    beamComponent.range = this.range
                    beamComponent.immortal = this.immortal
                    // @ts-ignore
                    this.weaponObject.addComponent(beamComponent)
                    // @ts-ignore
                    this.weaponObject.addComponent(polygon.clone())
                    let spawnPos = this.transform.position.clone()
                    instantiate(this.weaponObject, spawnPos)
                }
                    
                this.ammo -= Time.deltaTime * 1
                if (this.ammo <= 0) {
                    console.log("Weapon overheated")
                    // @ts-ignore
                    this.weaponObject.destroy()
                    this.weaponObject = null
                    this.overHeated = true
                }
            }
            else {
                console.log("Mouse position not found, cannot fire beam")
            }
        }
        if (this.weaponType === "orbit" && this.timeSinceLastFire >= this.cooldown) {
            this.timeSinceLastFire = 0
        }
    }

    update() {
        // @ts-ignore
        if (this.ammo >= this.magazine/5) {
            this.overHeated = false
        }
        if(!this.firing) {
            this.ammo += Time.deltaTime/this.cooldown
            // @ts-ignore
            this.weaponObject?.destroy()
            this.weaponObject = null
        }
        // @ts-ignore
        if (this.ammo > this.magazine) this.ammo = this.magazine
        this.timeSinceLastFire += Time.deltaTime
        this.firing = false
        if (Input.mouseButtonsDown.includes(0)) {
            this.fire()
        }
    }
}