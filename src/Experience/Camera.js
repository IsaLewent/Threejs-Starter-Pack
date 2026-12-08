import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import Expreience from './Experience.js'

export default class Camera {
    constructor() {
        // Setup
        this.experience = new Expreience()
        this.sizes = this.experience.sizes
        this.scene = this.experience.scene
        this.canvas = this.experience.canvas
        this.aspect = this.sizes.width / this.sizes.height

        this.setInstance()
        this.setOrbitControls()
    }

    setInstance() {
        this.instance = new THREE.PerspectiveCamera(75, this.aspect, 0.1, 100)
        this.instance.position.set(1, 2, 3)
        this.scene.add(this.instance)
    }

    setOrbitControls() {
        this.controls = new OrbitControls(this.instance, this.canvas)
        this.controls.enableDamping = true
    }

    resize() {
        this.instance.aspect = this.sizes.width / this.sizes.height
        this.instance.updateProjectionMatrix()
    }

    update() {
        this.controls.update()
        this.controls.dampingFactor = 0.05
    }

    destroy() {
        this.controls.dispose()
    }
}