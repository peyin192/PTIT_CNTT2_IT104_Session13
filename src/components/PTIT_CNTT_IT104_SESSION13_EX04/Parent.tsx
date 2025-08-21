import React, { Component } from 'react';
import Children from '../PTIT_CNTT_IT104_SESSION13_EX04/Children';

interface State {
  name: string;
}

class Parent extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      name: 'Nguyễn Văn Nam',
    };
  }

  render() {
    return (
      <div>
        <h3>Họ và tên bên component cha: {this.state.name}</h3>
        <Children name={this.state.name} />
      </div>
    );
  }
}

export default Parent;
