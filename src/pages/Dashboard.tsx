import React, { useState, useEffect } from 'react';
import {
  Briefcase, Users, TrendingUp, Calendar,
  CheckCircle, XCircle, Clock, Building2
} from 'lucide-react';
import { DashboardService } from '../services/dashboardService';
import { DashboardStats, Candidate } from '../types/database';
import './Dashboard.css';

export const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [topCandidates, setTopCandidates] = useState<Candidate[]>([]);
  const [pipeline, setPipeline] = useState<{ status: string; count: number; color: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [dashboardStats, candidates, pipelineData] = await Promise.all([
        DashboardService.getDashboardStats(),
        DashboardService.getTopCandidates(5),
        DashboardService.getCandidatePipeline(),
      ]);

      setStats(dashboardStats);
      setTopCandidates(candidates);
      setPipeline(pipelineData);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner-large"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  const kpiCards = [
    {
      title: 'Total Jobs',
      value: stats?.totalJobs || 0,
      subtitle: `${stats?.activeJobs || 0} active`,
      icon: <Briefcase size={24} />,
      color: '#6366f1',
      bgColor: '#eef2ff',
    },
    {
      title: 'Total Candidates',
      value: stats?.totalCandidates || 0,
      subtitle: 'In database',
      icon: <Users size={24} />,
      color: '#10b981',
      bgColor: '#d1fae5',
    },
    {
      title: 'Average Score',
      value: `${stats?.averageScore || 0}/100`,
      subtitle: 'Candidate quality',
      icon: <TrendingUp size={24} />,
      color: '#f59e0b',
      bgColor: '#fef3c7',
    },
    {
      title: 'Interviews',
      value: stats?.interviewsScheduled || 0,
      subtitle: 'Upcoming',
      icon: <Calendar size={24} />,
      color: '#8b5cf6',
      bgColor: '#ede9fe',
    },
    {
      title: 'Selected',
      value: stats?.selectedCount || 0,
      subtitle: 'Candidates hired',
      icon: <CheckCircle size={24} />,
      color: '#22c55e',
      bgColor: '#dcfce7',
    },
    {
      title: 'Screening',
      value: stats?.screeningCount || 0,
      subtitle: 'In progress',
      icon: <Clock size={24} />,
      color: '#3b82f6',
      bgColor: '#dbeafe',
    },
    {
      title: 'Rejected',
      value: stats?.rejectedCount || 0,
      subtitle: 'Not selected',
      icon: <XCircle size={24} />,
      color: '#ef4444',
      bgColor: '#fee2e2',
    },
    {
      title: 'Total Clients',
      value: stats?.totalClients || 0,
      subtitle: 'Active clients',
      icon: <Building2 size={24} />,
      color: '#06b6d4',
      bgColor: '#cffafe',
    },
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <h2 className="dashboard-title">Welcome back! 👋</h2>
          <p className="dashboard-subtitle">Here's what's happening with your recruitment today</p>
        </div>
        <button className="dashboard-refresh-btn" onClick={fetchDashboardData}>
          Refresh Data
        </button>
      </div>

      {/* KPI Cards Grid */}
      <div className="kpi-grid">
        {kpiCards.map((card, index) => (
          <div key={index} className="kpi-card">
            <div className="kpi-icon" style={{ backgroundColor: card.bgColor, color: card.color }}>
              {card.icon}
            </div>
            <div className="kpi-content">
              <p className="kpi-title">{card.title}</p>
              <h3 className="kpi-value">{card.value}</h3>
              <p className="kpi-subtitle">{card.subtitle}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        {/* Candidate Pipeline */}
        <div className="dashboard-card">
          <h3 className="card-title">Candidate Pipeline</h3>
          <div className="pipeline-container">
            {pipeline.length > 0 ? (
              pipeline.map((item, index) => (
                <div key={index} className="pipeline-item">
                  <div className="pipeline-label">
                    <span className="pipeline-dot" style={{ backgroundColor: item.color }}></span>
                    <span className="pipeline-status">{item.status}</span>
                  </div>
                  <div className="pipeline-bar-container">
                    <div
                      className="pipeline-bar"
                      style={{
                        width: `${(item.count / (stats?.totalCandidates || 1)) * 100}%`,
                        backgroundColor: item.color
                      }}
                    ></div>
                  </div>
                  <span className="pipeline-count">{item.count}</span>
                </div>
              ))
            ) : (
              <p className="empty-state">No pipeline data available</p>
            )}
          </div>
        </div>

        {/* Top Candidates */}
        <div className="dashboard-card">
          <h3 className="card-title">Top Candidates by Score</h3>
          <div className="candidates-list">
            {topCandidates.length > 0 ? (
              topCandidates.map((candidate, index) => (
                <div key={candidate.id} className="candidate-item">
                  <div className="candidate-rank">#{index + 1}</div>
                  <div className="candidate-info">
                    <p className="candidate-name">{candidate.name}</p>
                    <p className="candidate-email">{candidate.email}</p>
                  </div>
                  <div className="candidate-score">
                    <span className="score-badge">{candidate.overall_score}/100</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="empty-state">No candidates found</p>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="dashboard-card full-width">
        <h3 className="card-title">Recent Activity</h3>
        <div className="activity-list">
          {stats?.recentActivities && stats.recentActivities.length > 0 ? (
            stats.recentActivities.slice(0, 5).map((activity, index) => {
              const eventData = JSON.parse(activity.event_data);
              return (
                <div key={activity.id} className="activity-item">
                  <div className="activity-icon">
                    <Users size={16} />
                  </div>
                  <div className="activity-content">
                    <p className="activity-text">{eventData.action}</p>
                    <p className="activity-time">
                      {new Date(activity.created_at).toLocaleString()}
                    </p>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="empty-state">No recent activity</p>
          )}
        </div>
      </div>
    </div>
  );
};
