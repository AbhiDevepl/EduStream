import { Search, Bell, UserCircle } from 'lucide-react';

const TopNav = () => {
  return (
    <header className="topnav">
      <div className="search-bar">
        <Search className="search-icon" size={20} />
        <input type="text" placeholder="Search EduStream globally..." />
      </div>

      <div className="nav-actions">
        <button className="icon-btn">
          <Bell size={24} />
          <span className="badge">3</span>
        </button>
        <div className="profile-menu">
          <UserCircle size={32} className="avatar-placeholder" />
          <div className="profile-info">
            <span className="name">Principal Smith</span>
            <span className="role">Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNav;
