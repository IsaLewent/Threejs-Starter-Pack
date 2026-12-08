import EventEmitter from "./EventEmitter.js"

export default class Time extends EventEmitter {
    constructor() {
        super()

        this.start = Date.now()
        this.current = this.start
        this.elapsed = 0
        this.delta = 16
        this.animationId = null
        this.running = true

        window.requestAnimationFrame(() => {
            this.tick()
        })
    }

    tick() {
        if (!this.running) return

        const now = Date.now()
        this.delta = now - this.current
        this.current = now
        this.elapsed += this.delta

        this.trigger('tick')

        this.animationId = window.requestAnimationFrame(() => {
            this.tick()
        })
    }

    destroy() {
        this.running = false
        window.cancelAnimationFrame(this.animationId)
    }
}