import React, { Component } from 'react'
import Child from './Child'

const fullName:string="Nguyễn Văn Nam"

export default class Parents extends Component {

  render() {
    return (
      <div>
        <div>Họ và tên bên component cha: {fullName} </div>
        <Child name={fullName}/>
      </div>
    )
  }
}
