import React, { Component } from 'react';

type StateType = {
  company: string;
};
export default class UpdateState extends Component<{}, StateType> {
  constructor(props: {}) {
    super(props);
    this.state = {
      company: 'Rikkei Academy',
    };
  }

  handleChange = () => {
    this.setState({
      company: 'Rikkei Soft',
    });
  };

  render() {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Tên công ty: <strong>{this.state.company}</strong></h2>
        <button onClick={this.handleChange}>Change</button>
      </div>
    );
  }
}
