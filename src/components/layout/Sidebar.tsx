import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  GraduationCap,
  BarChart3,
  Newspaper,
  Calendar,
  Globe,
  Library,
  Settings,
} from 'lucide-react';

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="logo">
          <GraduationCap className="logo-icon" size={28} />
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
          <li>
            <NavLink to="/library" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Library size={20} />
              <span>Library</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/news" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Newspaper size={20} />
              <span>News</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/calendar" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Calendar size={20} />
              <span>Calendar</span>
            </NavLink>
          </li>
          <li>
            <NavLink to="/demographics" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
              <Globe size={20} />
              <span>Demographics</span>
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="sidebar-footer">
        <button type="button" className="nav-item">
          <Settings size={20} />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
