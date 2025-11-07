import * as THREE from 'three'
import Sizes from './Utils/Sizes.js'
import Time from './Utils/Time.js'
import Debug from './Utils/Debug.js'
import Camera from './Camera.js'
import Renderer from './Renderer.js'
import World from './World/World.js'
import Resources from './Utils/Resources.js'
import sources from './sources.js'

let instance = null
export default class Experience{
    constructor(canvas){
        if(instance){
            return instance
        }
        instance = this
        window.experience = this
        this.canvas = canvas

        this.debug = new Debug()
        this.sizes = new Sizes()
        this.time = new Time()

        this.scene = new THREE.Scene()
        this.resources = new Resources(sources)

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

    resize(){
        if(this.camera)
            this.camera.resize()
        if(this.renderer)
            this.renderer.resize()
    }

    update(){
        if(this.camera)
            this.camera.update()
        if(this.world)
            this.world.update()
        if(this.renderer)
            this.renderer.update()
    }

    destroy(){
        this.sizes.off('resize')
        this.time.off('tick')

        this.scene.traverse((child) => {
            if(child instanceof THREE.Mesh) {
                child.geometry?.dispose()
                for(const key in child.material) {
                    const value = child.material[key]
                    if(value && typeof value.dispose === 'function')
                        value.dispose()
                }
            }
        })

        if(this.camera && this.camera.controls)
            this.camera.controls.dispose()

        if(this.renderer && this.renderer.instance)
            this.renderer.instance.dispose()

        if(this.debug.active)
            this.debug.ui.destroy()
    }
}


