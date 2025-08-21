import React, { Component } from 'react';

interface State {
  id: number;
  ten: string;
  ngaySinh: string;
  diaChi: string;
}

class Exercise2 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      id: 1,
      ten: 'Nguyễn Văn Sơn',
      ngaySinh: '20/12/2023',
      diaChi: 'Thanh Xuân,Hà Nội',
    };
  }

  render() {
    const { id, ten, ngaySinh, diaChi } = this.state;

    return (
      <div>
        <h2>Thông tin cá nhân</h2>
        <p><strong>ID:</strong> {id}</p>
        <p><strong>Họ và tên:</strong> {ten}</p>
        <p><strong>Ngày sinh:</strong> {ngaySinh}</p>
        <p><strong>Địa chỉ:</strong> {diaChi}</p>
      </div>
    );
  }
}

export default Exercise2;
