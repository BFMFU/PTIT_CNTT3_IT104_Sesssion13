import React, { Component } from 'react'

type Props={
    name:string
}

export default class Child extends Component<Props> {
  render() {
    const {name}=this.props;
    return (
      <div>
        Họ và tên bên component con: {name}
      </div>
    )
  }
}
