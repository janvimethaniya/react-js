import { Component } from "react"
class LifecycleClass extends Component{
    constructor(){
        console.log("constructor called")
        super()     
        this.state={
            count:10
        }
        

    }
    componentDidMount(){
        console.log("componentDidMount called")
        setTimeout(()=>{
            this.setState({
                count:15
            })
        },3000)
    }
    static getDerivedStateFromProps(PrevProps,PrevState){
        console.log("getDerivedStateFromProps called");
        console.log('prev state is')
        console.log(PrevState)
        return null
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
     console.log("render method called");
     return (
        <div>
            <h2>Lifecycle of react js</h2>
            <h4>Count is--{this.state.count}</h4>
   </div>
     )
}
}
   

export default LifecycleClass

