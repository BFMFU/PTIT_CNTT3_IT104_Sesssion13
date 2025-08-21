import React, { Component } from 'react';
import Children from './Children';

type Product = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

interface State {
  product: Product;
}

export default class Exercise extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      product: {
        id: 1,
        name: 'Bưởi ba roi',
        price: 12000,
        quantity: 6
      }
    };
  }

  render() {
    return (
      <div>
        <h2>Dữ liệu trong component con</h2>
        <Children product={this.state.product} />
      </div>
    );
  }
}
