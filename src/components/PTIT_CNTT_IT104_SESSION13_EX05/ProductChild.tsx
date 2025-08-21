import React from 'react';
interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface Props {
  product: Product;
}

function ProductChild(props: Props) {
  const { id, name, price, quantity } = props.product;

  return (
    <div>
      <h3>Thông tin sản phẩm:</h3>
      <p>ID: {id}</p>
      <p>Tên sản phẩm: {name}</p>
      <p>Giá: {price.toLocaleString()} đ</p>
      <p>Số lượng: {quantity}</p>
    </div>
  );
}

export default ProductChild;
