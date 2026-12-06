class SceneManager {
    static currentScene
    static nextScene

    static update() {
        if (SceneManager.nextScene) {
            for(const gameObject of SceneManager.currentScene.gameObjects) {
                gameObject.sendMessage("OnDestroy")
            }
            SceneManager.currentScene = new SceneManager.nextScene()
            SceneManager.nextScene = undefined
        }
    }

    static loadScene(newScene, additive=false){
        if(!additive) SceneManager.nextScene = newScene
        else {
            const Scene = new newScene()
            for (const gameObject of Scene.gameObjects.filter(go => go.name != "Camera")) {
                gameObject.scene = SceneManager.currentScene
                SceneManager.currentScene.gameObjects.push(gameObject)
            }
        }
    }

    static getActiveScene(){
        return SceneManager.currentScene
    }
}