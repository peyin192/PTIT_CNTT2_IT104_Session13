import React, { Component } from 'react';
import ProductChild from './ProductChild';

interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface State {
  product: Product;
}

class ProductParent extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      product: {
        id: 1,
        name: 'Bưởi ba roi',
        price: 12000,
        quantity: 6,
      },
    };
  }

  render() {
    return (
      <div>
        <ProductChild product={this.state.product} />
      </div>
    );
  }
}
export default ProductParent;
