import React, { Component } from 'react'
interface InFo{
    id:number;
    name:string;
    dateOfBirth:string;
    address:string;
}

export default class Exercise02 extends Component<object, InFo> {
    constructor(props:object){
        super(props);
        this.state={
            id:1,
            name:"Nguyễn Văn Sơn",
            dateOfBirth:"20/12/2023",
            address:"Thanh Xuân, Hà Nội",
        }
    }
  render() {
    return (
      <div>
        <p>Id:{this.state.id} </p>
        <p>Tên:{this.state.name}</p>
        <p>Ngày Sinh: {this.state.dateOfBirth}</p>
        <p>Địa chỉ: {this.state.address}</p>
      </div>
    )
  }
}
