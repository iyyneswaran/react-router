import './App.css';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/contact';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import IEEEDayHero from './components/ieee';
import User from './components/User';
import OldBooks from './components/OldBook';
import NewBooks from './components/NewBooks';
import Login from './components/Login';
import Dashboard from './components/Dashboard';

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
          <li><Link to='/book-types/old_books'>Old books</Link></li>
          <li><Link to='/book-types/new_books'>New books</Link></li>
          <li><Link to='/login'>Login</Link></li>
        </ul>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact-us' element={<Contact />} />
          <Route path='/user/:id' element={<User />} />
          {/* nested routes  */}
          <Route path='/book-types'>
            <Route path='old_books' element={<OldBooks />} />
            <Route path='new_books' element={<NewBooks />} />
          </Route>
          <Route path='/login' element={<Login />} />
          <Route path='/dashboard' element={<Dashboard />} />
        </Routes>
      </BrowserRouter>

      {/* <IEEEDayHero /> */}
    </div>
  );
}

export default App;
