// Movement
class Chase {
    constructor(self, target) {
        this.self = self
        this.target = target
    }
    update(gameObject) {
        
    }
    reset() {

    }
}

class Circle {
    constructor(self, target, circlingDistance) {
        this.self = self
        this.target = target
        this.circlingDistance = circlingDistance
    }
    update(gameObject) {
        
    }
    reset() {

    }
}

// Other
class Fire {
    constructor(weapon) {
        this.weapon = weapon
    }
    update(gameObject) {
        // Might want something on calling the weapons fire?
        instantiate(new this.weapon, gameObject.transform.position.clone())
        return BehaviorTree.SUCCEEDED
    }
}