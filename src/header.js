import './header.scss';
import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <ul className='right-menu'>
        <li><NavLink to="/">Dashboard</NavLink></li>
        <li><NavLink to="/login">Login</NavLink></li>
        <li><NavLink to="/settings">Settings</NavLink></li>
    </ul>
  );
}

export default Header;