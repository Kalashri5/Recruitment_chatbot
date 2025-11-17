import React, { useState } from 'react';
import { Search, Bell, User, Settings, LogOut } from 'lucide-react';
import './Header.css';

interface HeaderProps {
  title: string;
  onSearch?: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ title, onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1 className="header-title">{title}</h1>
      </div>

      <div className="header-center">
        <form onSubmit={handleSearch} className="search-form">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search jobs, candidates, clients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </form>
      </div>

      <div className="header-right">
        <button className="header-btn" title="Notifications">
          <Bell size={20} />
          <span className="notification-badge">3</span>
        </button>

        <button className="header-btn" title="Settings">
          <Settings size={20} />
        </button>

        <div className="profile-menu-wrapper">
          <button
            className="profile-btn"
            onClick={() => setShowProfileMenu(!showProfileMenu)}
          >
            <div className="profile-avatar">
              <User size={18} />
            </div>
            <span className="profile-name">Recruiter</span>
          </button>

          {showProfileMenu && (
            <div className="profile-dropdown">
              <div className="profile-info">
                <div className="profile-avatar-large">
                  <User size={24} />
                </div>
                <div>
                  <p className="profile-name-large">HR Recruiter</p>
                  <p className="profile-email">recruiter@hrumbles.ai</p>
                </div>
              </div>
              <div className="profile-menu-divider" />
              <button className="profile-menu-item">
                <Settings size={16} />
                <span>Settings</span>
              </button>
              <button className="profile-menu-item logout">
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
