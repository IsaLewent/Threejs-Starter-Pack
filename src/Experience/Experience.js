import * as THREE from 'three'
import Resources from './Utils/Resources.js'
import Renderer from './Renderer.js'
import sources from './source.js'
import Camera from './Camera.js'
import World from './World/World.js'
import Sizes from './Utils/Sizes.js'
import Debug from './Utils/Debug.js'
import Time from './Utils/Time.js'

export default class Experience {
    constructor() {
        if (Experience.instance) {
            return Experience.instance
        }
        Experience.instance = this

        // Global access
        window.experience = this

        // Setup
        this.canvas = document.querySelector('canvas.webgl')

        this.debug = new Debug()
        this.sizes = new Sizes()
        this.time = new Time()
        this.resources = new Resources(sources)
        this.scene = new THREE.Scene()
        this.camera = new Camera()
        this.renderer = new Renderer()
        this.world = new World()


        this.sizes.on('resize', () => {
            this.resize()
        })

        this.time.on('tick', () => {
            this.update()
        })
    }

    resize() {
        this.camera.resize()
        this.renderer.resize()
    }

    update() {
        this.debug.begin()
        this.camera.update()
        this.world.update()
        this.renderer.update()
        this.debug.end()
    }

    destroy() {
        this.sizes.destroy()
        this.time.destroy()
        this.camera.destroy()
        this.renderer.destroy()
        this.world.destroy()

        if (this.debug.active) {
            this.debug.pane.dispose()
            this.debug.stats.dom.remove()
        }

        Experience.instance = null
        window.experience = null
    }
}