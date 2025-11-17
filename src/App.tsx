import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './pages/Dashboard';
import { JobsPage } from './pages/JobsPage';
import { CandidatesPage } from './pages/CandidatesPage';
import { RecruitmentChatbot } from './components/RecruitmentChatbot';
import { DashboardService } from './services/dashboardService';
import './App.css';

type PageType = 'dashboard' | 'jobs' | 'candidates' | 'interviews' | 'clients' | 'analytics' | 'chatbot';

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [searchResults, setSearchResults] = useState<any>(null);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as PageType);
    setSearchResults(null);
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;
    try {
      const results = await DashboardService.globalSearch(query);
      setSearchResults(results);
      console.log('Search results:', results);
    } catch (error) {
      console.error('Search error:', error);
    }
  };

  const getPageTitle = () => {
    const titles: Record<PageType, string> = {
      dashboard: 'Dashboard',
      jobs: 'Jobs',
      candidates: 'Candidates',
      interviews: 'Interviews',
      clients: 'Clients',
      analytics: 'Analytics',
      chatbot: 'AI Assistant',
    };
    return titles[currentPage];
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'jobs':
        return <JobsPage />;
      case 'candidates':
        return <CandidatesPage />;
      case 'chatbot':
        return (
          <div className="chatbot-page-container">
            <RecruitmentChatbot jobId="all" jobTitle="All Positions" />
          </div>
        );
      case 'interviews':
        return (
          <div className="coming-soon-container">
            <h2>🗓️ Interviews</h2>
            <p>Interview scheduling and management coming soon!</p>
          </div>
        );
      case 'clients':
        return (
          <div className="coming-soon-container">
            <h2>🏢 Clients</h2>
            <p>Client management dashboard coming soon!</p>
          </div>
        );
      case 'analytics':
        return (
          <div className="coming-soon-container">
            <h2>📊 Analytics</h2>
            <p>Advanced analytics and reports coming soon!</p>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />

      <div className="main-content">
        <Header title={getPageTitle()} onSearch={handleSearch} />

        <div className="page-content">
          {searchResults && (
            <div className="search-results-banner">
              <p>
                Found: {searchResults.jobs.length} jobs, {searchResults.candidates.length} candidates,{' '}
                {searchResults.clients.length} clients
              </p>
              <button onClick={() => setSearchResults(null)}>Clear</button>
            </div>
          )}
          {renderPage()}
        </div>
      </div>
    </div>
  );
}

export default App;