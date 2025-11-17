import React from 'react';
import { Home, Briefcase, Users, Calendar, MessageSquare, BarChart3, Building2, Sparkles } from 'lucide-react';
import './Sidebar.css';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <Home size={20} /> },
  { id: 'jobs', label: 'Jobs', icon: <Briefcase size={20} /> },
  { id: 'candidates', label: 'Candidates', icon: <Users size={20} /> },
  { id: 'interviews', label: 'Interviews', icon: <Calendar size={20} /> },
  { id: 'clients', label: 'Clients', icon: <Building2 size={20} /> },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={20} /> },
  { id: 'chatbot', label: 'AI Assistant', icon: <MessageSquare size={20} /> },
];

export const Sidebar: React.FC<SidebarProps> = ({ currentPage, onNavigate }) => {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <Sparkles size={24} className="logo-icon" />
          <span className="logo-text">hrumbles.ai</span>
        </div>
        <p className="sidebar-tagline">AI-Powered Recruitment</p>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${currentPage === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <p className="footer-text">© 2025 hrumbles.ai</p>
        <p className="footer-version">v1.0.0</p>
      </div>
    </div>
  );
};
