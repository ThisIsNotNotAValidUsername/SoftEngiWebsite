class MainSceneUIComponent extends Component {
    start() {
        let yStep = window.innerHeight / 10
        if (yStep > 50) yStep = 50
        let xStep = window.innerWidth / 10
        if (xStep > 50) xStep = 50
        
        const screenSize = Engine.cameraWidth
        const aspectRatio = Engine.aspectRatio
        
        let cameraHeight = screenSize / aspectRatio
        let cameraWidth = screenSize * aspectRatio
        
        // The box that separates the UI objects from the main game
        let UIBox = new GameObject("UIBox")
        UIBox.layer = "UICustom"
        let UIPolygon = new Polygon()
        const UIBoxHeight = 180
        UIPolygon.points = [
            new Vector2(0, cameraHeight),
            new Vector2(0, cameraHeight - UIBoxHeight),
            new Vector2(cameraWidth, cameraHeight - UIBoxHeight),
            new Vector2(cameraWidth, cameraHeight),
            new Vector2(0, cameraHeight)
        ]
        UIPolygon.lineWidth = 20
        UIPolygon.strokeStyle = "black"
        UIPolygon.fillStyle = Colors.BLUESLATE
        let UIComponent = new Component()
        // @ts-ignore
        UIComponent.update = function() {
            UIBox.transform.position = Camera.main.transform.position.subtract(new Vector2(cameraWidth / 2, cameraHeight / 2))
        }
        UIBox.addComponent(UIPolygon)
        UIBox.addComponent(UIComponent)
        instantiate(UIBox)
        
        // Will require finished EnemyWaveManagerGameObject and its Component
        let waveCounterText = new GameObject("WaveCounterText")
        waveCounterText.layer = "UICustom"
        let waveCounterLabel = new TextLabel()
        waveCounterLabel.text = "Wave"
        waveCounterLabel.font = "50px Upheaval"
        waveCounterLabel.strokeStyle = "black"
        waveCounterLabel.lineWidth = 4
        waveCounterLabel.fillStyle = Colors.MUTEDTEAL
        let waveCounterComponent = new Component()
        // @ts-ignore
        waveCounterComponent.update = function() {
            // @ts-ignore
            waveCounterText.transform.position = Camera.main.transform.position.add(new Vector2(-cameraWidth / 2 + xStep, cameraHeight / 2 - yStep * 2.5))
        }
        waveCounterText.addComponent(waveCounterLabel)
        waveCounterText.addComponent(waveCounterComponent)
        instantiate(waveCounterText)

        let waveCounterCounter = new GameObject("WaveCounterCounter")
        waveCounterCounter.layer = "UICustom"
        let waveCounterCounterLabel = new TextLabel()
        waveCounterCounterLabel.text = "0"
        waveCounterCounterLabel.font = "50px Upheaval"
        waveCounterCounterLabel.strokeStyle = "black"
        waveCounterCounterLabel.lineWidth = 4
        waveCounterCounterLabel.fillStyle = Colors.PARCHMENT
        let waveCounterCounterComponent = new Component()
        // @ts-ignore
        waveCounterCounterComponent.update = function() {
            waveCounterCounterLabel.text = Globals.currentWave.toString()
            waveCounterCounter.transform.position = Camera.main.transform.position.add(new Vector2(-cameraWidth / 2 + xStep * 5, cameraHeight / 2 - yStep * 2.5))
        }
        waveCounterCounter.addComponent(waveCounterCounterLabel)
        waveCounterCounter.addComponent(waveCounterCounterComponent)
        instantiate(waveCounterCounter)
        
        // Counter using the Globals.kills value
        let killsCounterText = new GameObject("KillsCounterText")
        killsCounterText.layer = "UICustom"
        let killsCounterLabel = new TextLabel()
        killsCounterLabel.text = "Kills"
        killsCounterLabel.font = "50px Upheaval"
        killsCounterLabel.strokeStyle = "black"
        killsCounterLabel.lineWidth = 4
        killsCounterLabel.fillStyle = Colors.MUTEDTEAL
        let killsCounterComponent = new Component()
        // @ts-ignore
        killsCounterComponent.update = function() {
            killsCounterText.transform.position = Camera.main.transform.position.add(new Vector2(-cameraWidth / 2 + xStep, cameraHeight / 2 - yStep * 1.5))
        }
        killsCounterText.addComponent(killsCounterLabel)
        killsCounterText.addComponent(killsCounterComponent)
        instantiate(killsCounterText)

        let killsCounterCounter = new GameObject("KillsCounterCounter")
        killsCounterCounter.layer = "UICustom"
        let killsCounterCounterLabel = new TextLabel()
        killsCounterCounterLabel.text = "0"
        killsCounterCounterLabel.font = "50px Upheaval"
        killsCounterCounterLabel.strokeStyle = "black"
        killsCounterCounterLabel.lineWidth = 4
        killsCounterCounterLabel.fillStyle = Colors.PARCHMENT
        let killsCounterCounterComponent = new Component()
        // @ts-ignore
        killsCounterCounterComponent.update = function() {
            killsCounterCounterLabel.text = Globals.kills.toString()
            killsCounterCounter.transform.position = Camera.main.transform.position.add(new Vector2(-cameraWidth / 2 + xStep * 5, cameraHeight / 2 - yStep * 1.5))
        }
        killsCounterCounter.addComponent(killsCounterCounterLabel)
        killsCounterCounter.addComponent(killsCounterCounterComponent)
        instantiate(killsCounterCounter)
        
        // Counter using the Globals.score value
        let scoreCounterText = new GameObject("ScoreCounterText")
        scoreCounterText.layer = "UICustom"
        let scoreCounterLabel = new TextLabel()
        scoreCounterLabel.text = "Score"
        scoreCounterLabel.font = "50px Upheaval"
        scoreCounterLabel.strokeStyle = "black"
        scoreCounterLabel.lineWidth = 4
        scoreCounterLabel.fillStyle = Colors.MUTEDTEAL
        let scoreCounterComponent = new Component()
        // @ts-ignore
        scoreCounterComponent.update = function() {
            scoreCounterText.transform.position = Camera.main.transform.position.add(new Vector2(-cameraWidth / 2 + xStep, cameraHeight / 2 - yStep * 0.5))
        }
        scoreCounterText.addComponent(scoreCounterLabel)
        scoreCounterText.addComponent(scoreCounterComponent)
        instantiate(scoreCounterText)

        let scoreCounterCounter = new GameObject("ScoreCounterCounter")
        scoreCounterCounter.layer = "UICustom"
        let scoreCounterCounterLabel = new TextLabel()
        scoreCounterCounterLabel.text = "0"
        scoreCounterCounterLabel.font = "50px Upheaval"
        scoreCounterCounterLabel.strokeStyle = "black"
        scoreCounterCounterLabel.lineWidth = 4
        scoreCounterCounterLabel.fillStyle = Colors.PARCHMENT
        let scoreCounterCounterComponent = new Component()
        // @ts-ignore
        scoreCounterCounterComponent.update = function() {
            scoreCounterCounterLabel.text = Globals.score.toString()
            scoreCounterCounter.transform.position = Camera.main.transform.position.add(new Vector2(-cameraWidth / 2 + xStep * 5, cameraHeight / 2 - yStep * 0.5))
        }
        scoreCounterCounter.addComponent(scoreCounterCounterLabel)
        scoreCounterCounter.addComponent(scoreCounterCounterComponent)
        instantiate(scoreCounterCounter)
    }

    update() {
        this.parentTransform = Camera.main.transform
    }
}