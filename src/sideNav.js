import './sideNav.scss';
import { NavLink } from 'react-router-dom';

function SideNav() {
  return (
    <nav className="side-nav" aria-label="Main navigation">
      <ul>
        <li><NavLink to="/" end>Overview</NavLink></li>
        <li><NavLink to="/settings">Settings</NavLink></li>
        <li><NavLink to="/login">Login</NavLink></li>
      </ul>
    </nav>
  );
}

export default SideNav;
