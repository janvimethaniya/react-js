import {componet} from 'react';
class Lifecyclepra extends componet{
    constructor(){
        console.log("constructor called")
        super()     
        this.state={
            count:10
        }
    }

    componetDidMount(){
        console.log("componetDidMount called")
        setTimeout(()=>{
            this.setState({
                count:15
            })
        },3000)
    }
    static getDerivedStateFromProps(PrevProps,PrevState){{
        console.log("getDerivedStateFromProps called");
        console.log('prev state is')
        console.log(PrevState)
        return null
    }
    }
    shouldComponentUpdate(){
        console.log("shouldComponentUpdate called")
        return true
    }
    getSnapshotBeforeUpdate(pr,st){
        console.log("getSnapshotBeforeUpdate called")
        console.log(st)
        return null 
    }

    componentDidUpdate(){
        console.log("finally component updated")
    }


render(){
    console.log("render method called")
    return(
<div>
    <h3>Life cycle...</h3>
    <h2>count is---{this.state.count}</h2>
</div>
    )
}
}

export default Lifecyclepra