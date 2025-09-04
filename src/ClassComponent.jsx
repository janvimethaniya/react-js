import { Component } from "react"

class ClassComponent extends Component{
    constructor(){
        super()
        this.state={
            name:"Hello",
            age:25
        }
    }
    changeName=()=>{
        this.setState({
            name:"abc"
        })
    }
render(){
    return(
        <div>
            <h2>class component example</h2>
<h3>Name is-----{this.state.name}</h3>
<h3>Age is-----{this.state.age}</h3>
<button onClick={this.changeName}>Change name</button>
<button onClick={()=>this.setState({age:44})}>change age</button>
        </div>
    )
}
}
export default ClassComponent