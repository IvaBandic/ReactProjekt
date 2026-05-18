import './App.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Main from './Components/main';
import Pjesme from './Components/pjesmebrowse';
import About from './Components/about';
import PjesmeINDV from './Components/pjesme';


function App() {
  return (
    <BrowserRouter>
      <nav>
        <h1>Apollo Music</h1>
        <Link to="/">Homepage</Link>
        <Link to="/pjesmelista">Pjesme</Link>
        <Link to="/about">O nama</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Main />}></Route>
        <Route path="/pjesmelista" element={<Pjesme />}></Route>
          <Route path="/pjesmelista/pjesme/:songID" element={<PjesmeINDV/>}></Route>
        <Route path="/about" element={<About />}></Route>
      </Routes>
      <footer>
        <Link to="/">Homepage</Link>
        <Link to="/pjesmelista">Pjesme</Link>
        <Link to="/about">O nama</Link>
        <div className='yuh'>
          <img src="/icon.png" className="stickerhahasocuteimkillingmyselrf"></img>
        </div>
      </footer>
    </BrowserRouter>
  );
}

export default App;
