class GameObject {
    components = []
    hasStarted = false
    markedForDestroy = false
    name
    physicsStatic = false
    id
    scene
    layer = "default"
    static nextID = 0

    constructor(name, options = {}) {
        this.addComponent(new Transform)
        this.name = name
        this.id = GameObject.nextID
        GameObject.nextID++
        Object.assign(this, options)
    }

    addComponent(component, options = {}) {
        Object.assign(component, options)
        this.components.push(component)
        component.gameObject = this
        return component
    }

    // Only tells the parent
    sendMessage(message, args = []) {
        if (!this.hasStarted) {
            this.hasStarted = true
            this.broadcastMessage("start")
        }
        for(const component of this.components) {
            component[message]?.(...args)
        }
    }

    // Tells the children and parent
    broadcastMessage(message, args = []) {
        if (!this.hasStarted) {
            this.hasStarted = true
            this.broadcastMessage("start")
        }
        for(const component of this.components) {
            component[message]?.(...args)
        }
        for (const child of SceneManager.getActiveScene().gameObjects.filter(go => go.transform.parent == this)) {
            child.broadcastMessage(message, args)
        }
    }

    update() {
        this.sendMessage("update")
    }

    draw(ctx) {
        ctx.save()
        ctx.setTransform(ctx.getTransform().multiply(this.transform.getWorldMatrix()))
        this.sendMessage("draw", [ctx])
        ctx.restore()
    }

    destroy() {
        this.markedForDestroy = true
    }

    getComponent(type) {
        return this.components.find(c => c instanceof type)
    }

    getComponents(type) {
        return this.components.filter(c => c instanceof type)
    }

    get transform() {
        return this.components[0]
    }

    static find(name) {
        // If there is an error it is likely that a name is mispelled
        return SceneManager.getActiveScene().gameObjects.find(go => go.name === name)
    }
}