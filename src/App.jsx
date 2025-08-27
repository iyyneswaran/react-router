import './App.css';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/contact';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import IEEEDayHero from './components/ieee';
import User from './components/User';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <ul>
          <li><Link to='/'>Home</Link></li>
          <li><Link to='/about'>About Us</Link></li>
          <li><Link to='/contact-us'>Contact Us</Link></li>
          <li><Link to='/user/1'>User 1</Link></li>
          <li><Link to='/user/2'>User 2</Link></li>
        </ul>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact-us' element={<Contact />} />
          <Route path='/user/:id' element={<User />} />
        </Routes>
      </BrowserRouter>

      {/* <IEEEDayHero /> */}
    </div>
  );
}

export default App;
