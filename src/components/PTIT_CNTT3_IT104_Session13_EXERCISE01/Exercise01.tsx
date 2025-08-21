import React, { Component } from 'react'

interface Name{
    name:string;
}

export default class Exercise01 extends Component<object,Name> {
    constructor(props:object){
        super(props);
        this.state={
            name:"Nguyễn Minh Sơn"
        }
    }
  render() {
    return (
      <div>
        Họ và tên : {this.state.name}
      </div>
    )
  }
}
