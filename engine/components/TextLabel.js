class TextLabel extends Component {
    font = "20px Arial"
    fillStyle = "black"
    text = "[No Text]"
    strokeStyle = "transparent"
    lineWidth = 4
    metrics

    draw(ctx) {
        ctx.save()
                
        ctx.font = this.font
        ctx.fillStyle = this.fillStyle
        ctx.strokeStyle = this.strokeStyle
        ctx.lineWidth = this.lineWidth
        
        this.metrics = ctx.measureText(this.text)

        ctx.strokeText(this.text, 0, 0)
        ctx.fillText(this.text, 0, 0)

        ctx.restore()
    }
}