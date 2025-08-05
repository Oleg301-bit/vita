import { Component } from 'react';
import './App.css';
import Header from './components/Header/Header';
import Main from './components/Main/Main';

class App extends Component {
  /*constructor(props) {
    super(props);
    this.state = {
      count: 0,
    };
  }*/
  state = {
    count: 0,
    movies: ['Gladiator', 'Garry Potter', 'Lord Of The Rings'],
  };
  name = 'John';
  getName() {
    return this.name;
  }
  render() {
    return (
      <>
        <div className='card'>
          <button
            onClick={() => this.setState({ count: this.state.count + 1 })}
          >
            count is {this.state.count}
          </button>
          <Header
            count={this.state.count}
            movies={this.state.movies}
            name='Bill'
            show={this.getName}
          />
          <Main show={this.getName} />
          <p>
            Edit <code>src/App.jsx</code> and save to test HMR
          </p>
        </div>
        <p className='read-the-docs'>
          Click on the Vite and React logos to learn more
        </p>
      </>
    );
  }
}

export default App;
