import './App.css';
import NavigationBar from './components/NavigationBar';
import "./style/landingPage.css"
import Trending from './components/Trending';
import Intro from './components/Intro';
import Film from './components/Film';

function App() {
  return (
    <div>
      {/* intro section */}
      <div className="myBG">
        <NavigationBar />
        <Intro />
      </div>
      {/* end of intro */}

      {/* trending section */}
      <div className="trending">
        <Trending />
      </div>
      {/* end of trending section */}

      {/* list film */}
      <div className="film">
        <Film />
      </div>
    </div>
  );
}

export default App;
