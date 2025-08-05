import React, { Component } from 'react';

export class Main extends Component {
  render() {
    return (
      <>
        <p>Hello {this.props.name}</p>
        <p>No i am {this.props.show()}</p>
      </>
    );
  }
}

export default Main;


