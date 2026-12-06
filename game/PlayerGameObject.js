class PlayerGameObject extends GameObject {
    // Make polygon based on health, shrinking the less health
    constructor(weaponType = "beam") {
        super("PlayerGameObject")
        this.layer = "player"
        this.addComponent(new PlayerComponent())
        this.addComponent(new Collider())
        this.addComponent(new RigidBody())
        this.addComponent(new PlayerPointerComponent())
        this.addComponent(new PlayerCursorComponent())
        
        let weaponPoints = Engine.generateCirclePoints(15, 250)
        let weaponPolygon = new Polygon()
        weaponPolygon.points = weaponPoints
        weaponPolygon.fillStyle = "lightblue"
        weaponPolygon.strokeStyle = "black"
        weaponPolygon.lineWidth = 2
        

        let weaponDeathEffect = new DeathEffectComponent()
        weaponDeathEffect.lineColor = {r: 173, g: 216, b: 230}
        weaponDeathEffect.lineLength = 8
        weaponDeathEffect.lineLifetime = 0.2

        if (weaponType === "projectile") {
            // Projectile Weapon Type
            this.addComponent(new Weapon(), {
                layer: "playerWeapon",
                weaponType: "projectile",
                polygon: weaponPolygon,
                deathEffect: weaponDeathEffect,
                speed: 300,
                health: 3,
                damage: 1,
                lifespan: 1.5,
                cooldown: 1
            })
        }
        else if (weaponType === "beam") {
            // Beam Weapon Type
            this.addComponent(new Weapon(), {
                layer: "playerWeapon",
                weaponType: "beam",
                damage: 3,
                range: 300,
                magazine: 10,
                cooldown: 1,
            })
        }
        
        let points = Engine.generateCirclePoints(30, 4)
        this.addComponent(new Polygon(), {
            points: [
                ...points,
            ],
            fillStyle: "teal",
            strokeStyle: "black",
            lineWidth: 3,
        })
    }
}