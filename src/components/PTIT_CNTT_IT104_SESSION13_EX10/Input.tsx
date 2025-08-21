import React, { Component, ChangeEvent } from 'react';

type StateType = {
  value: string;
};

export default class Input extends Component<{}, StateType> {
  constructor(props: {}) {
    super(props);
    this.state = {
      value: '',
    };
  }
  handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    this.setState({
      value: event.target.value,
    });
  };

  render() {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Dữ liệu: {this.state.value}</h2>
        <input
          type="text"
          value={this.state.value}
          onChange={this.handleChange}
          style={{ padding: '10px', fontSize: '16px', width: '300px' }}
        />
      </div>
    );
  }
}
