class Time {
    static deltaTime = 1/60 * 30 // Only a default time, is being changed somewhere
    static timeScale = 1 // Multiplier for deltaTime, allows for slow motion and fast forward
    static time = 0 // Time since game start
    static frameCount = 0 // Frames since game started

    // Look into making a modifiable time? This would allow time-based weapons / slows
    static update() {
        Time.time += Time.deltaTime
        Time.frameCount++
    }
}