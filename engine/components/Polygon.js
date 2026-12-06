class Polygon extends Component {
    points = []
    fillStyle = "black"
    strokeStyle = "transparent"
    lineWidth = 5
    rotation = 0
    
    clone() {
        let newPolygon = new Polygon()
        newPolygon.points = this.points
        newPolygon.fillStyle = this.fillStyle
        newPolygon.strokeStyle = this.strokeStyle
        newPolygon.lineWidth = this.lineWidth
        newPolygon.rotation = this.rotation
        return newPolygon
    }

    rotatePoints() {
        let rotate = this.rotation * Math.PI / 180
        let cos = Math.cos(rotate)
        let sin = Math.sin(rotate)
        let newPoints = []
        for (let i = 0; i < this.points.length; i++) {
            let point = this.points[i]
            let x = point.x * cos - point.y * sin
            let y = point.x * sin + point.y * cos
            newPoints.push(new Vector2(x, y))
        }
        return newPoints
    }

    draw(ctx) {
        ctx.save()
        // ctx.translate(this.transform.position.x, this.transform.position.y)

        ctx.beginPath()
        
        let pointsToDraw = this.points
        if (this.rotation !== 0) { pointsToDraw = this.rotatePoints() }
        for(const point of pointsToDraw) {
            ctx.lineTo(point.x, point.y)
        }

        // Close the path to create a polygon
        // If this is not done, the lines will not
        // properly line up and one corner will be missing
        ctx.closePath()

        ctx.fillStyle = this.fillStyle
        ctx.strokeStyle = this.strokeStyle
        ctx.lineWidth = this.lineWidth

        ctx.stroke()
        ctx.fill()

        ctx.restore()
    }
}