export default class EventEmitter
{
    constructor()
    {
        this.callbacks = {}
    }

    on(name, callback)
    {
        if(!name || typeof callback !== 'function')
            return this
        if(!this.callbacks[name])
            this.callbacks[name] = []
        this.callbacks[name].push(callback)
        return this
    }

    off(name)
    {
        if(!name)
            return this
        if(this.callbacks[name])
            delete this.callbacks[name]
        return this
    }

    trigger(name, args = [])
    {
        const list = this.callbacks[name]
        if(!list)
            return null
        let finalResult = undefined
        for(const cb of list)
        {
            const res = cb.apply(this, args)
            if(typeof finalResult === 'undefined')
                finalResult = res
        }
        return finalResult
    }
}


