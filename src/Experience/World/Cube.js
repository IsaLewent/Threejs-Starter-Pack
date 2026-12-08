import * as THREE from 'three'
import Experience from '../Experience.js'

export default class World {
    constructor() {
        // Setup
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.time = this.experience.time
        this.resources = this.experience.resources
        this.debug = this.experience.debug

        this.setGeometry()
        this.setMaterial()
        this.setMesh()
        this.setDebug()
    }

    setGeometry() {
        this.geometry = new THREE.BoxGeometry(1, 1, 1)
    }

    setMaterial() {
        this.texture = this.resources.items.Test1Texture
        this.texture2 = this.resources.items.Test2Texture
        console.log(this.texture)

        this.material = new THREE.MeshBasicMaterial({ map: this.texture })
    }

    setMesh() {
        this.mesh = new THREE.Mesh(this.geometry, this.material)
        this.mesh.position.set(0, 0, 0)
        this.scene.add(this.mesh)
    }

    setDebug() {
        if (this.debug.active) {
            this.debugFolder = this.debug.pane.addFolder({ title: 'cube' })
            this.debugFolder.addBinding(this.mesh.position, 'y', {
                min: -3, max: 3, step: 0.01
            })
            this.debugFolder.addBinding(this.material, 'wireframe')
        }
    }

    update() {
        this.mesh.rotation.y += 0.01
    }

    destroy() {
        this.geometry.dispose()
        this.material.dispose()
        this.texture.dispose()
        this.texture2.dispose()
        this.scene.remove(this.mesh)
    }
}
