import React, { Component } from 'react'
interface Info{
    id:number;
    name:string;
    age:number;
}
interface User {
    info:Info[];
}
export default class Exercise03 extends Component<object, User> {
    constructor(props:object){
        super(props);
        this.state= {
            info: [
                {
                    id:1,
                    name:"John",
                    age:30
                },
                {
                    id:2,
                    name:"Mary",
                    age:25
                },
                {
                    id:3,
                    name:"Jane",
                    age:20
                }
            ]
        }
            
    }
    render() {
    return (
      <table>
        <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Age</th>
        </tr>
        {this.state.info.map((item)=><tr key={item.id}>
             <td>{item.id}</td>
             <td>{item.name}</td>
             <td>{item.age}</td> 
             </tr>
             )}
      </table>
    )
  }
}
