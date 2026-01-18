import './App.scss';
import Header from './header';
import SideNav from './sideNav';
import Dashboard from './dashboard';
import Login from './login';
import Settings from './settings';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div>
      <div className='header-nav'>
        <Header />
      </div>
      <SideNav />
      <div className='content'>
        <Routes>
          <Route path='/' element={<Dashboard />} />
          <Route path='/login' element={<Login />} />
          <Route path='/settings' element={<Settings />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
