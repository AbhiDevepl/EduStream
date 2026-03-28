import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, BarChart3, Settings } from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <BookOpen className="logo-icon" size={28} />
          <h2>EduStream</h2>
        </div>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          <li>
            <NavLink to="/dashboard" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <LayoutDashboard size={20} />
              <span>Dashboard</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/students" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Users size={20} />
              <span>Students</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/teachers" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <BookOpen size={20} />
              <span>Faculty</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/analytics" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <BarChart3 size={20} />
              <span>Analytics</span>
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item">
          <Settings size={20} />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
