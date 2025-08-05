import { Component } from 'react';

export class Header extends Component {
  render() {
    const count = this.props.count;
    const movies = this.props.movies;
    return (
      <>
        <h2>Header</h2>
        <p>{count}</p>
        <p>Hello {this.props.name}</p>
        <p>No i am {this.props.show()}</p>
        <ul>
          {movies.map((movies) => {
            return <li key={movies}>{movies}</li>;
          })}
        </ul>
      </>
    );
  }
}

export default Header;


