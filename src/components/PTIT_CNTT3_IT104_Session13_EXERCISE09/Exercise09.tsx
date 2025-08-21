import React, { Component } from 'react';

interface State {
  company: string;
}

export default class UpdateState extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      company: 'Rikkei Academy'
    };
  }

  handleChange = () => {
    this.setState({ company: 'Rikkei Soft' });
  };

  render() {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial' }}>
        <h2>Tên công ty: {this.state.company}</h2>
        <button
          style={{
            padding: '8px 16px',
            fontSize: '16px',
            marginTop: '10px',
            cursor: 'pointer'
          }}
          onClick={this.handleChange}
        >
          Change
        </button>
      </div>
    );
  }
}
