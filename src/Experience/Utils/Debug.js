import { Pane } from 'tweakpane'
import Stats from 'stats.js'

export default class Debug {
    constructor() {
        // Check if debug mode is active
        this.active = window.location.hash === '#debug'

        if (this.active) {
            this.pane = new Pane({ title: 'Debug' })

            this.stats = new Stats()
            this.stats.showPanel(1)
            this.stats.dom.style.top = '0px'
            this.stats.dom.style.left = '0px'
            document.body.appendChild(this.stats.dom)
        }
    }

    begin() {
        if (this.active) {
            this.stats.begin()
        }
    }

    end() {
        if (this.active) {
            this.stats.end()
        }
    }

    destroy() {
        if (this.active) {
            this.pane.destroy()
            this.stats.dom.remove()
        }
    }
}