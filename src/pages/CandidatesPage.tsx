import React, { useState, useEffect } from 'react';
import { Users, Mail, Phone, Award, MapPin, Calendar, ExternalLink } from 'lucide-react';
import { DashboardService } from '../services/dashboardService';
import { Candidate } from '../types/database';
import './CandidatesPage.css';

export const CandidatesPage: React.FC = () => {
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'screening' | 'selected' | 'rejected'>('all');

  useEffect(() => {
    fetchCandidates();
  }, [filter]);

  const fetchCandidates = async () => {
    try {
      setLoading(true);
      const filters = filter === 'all' ? {} : { status: filter };
      const data = await DashboardService.getCandidates({ ...filters, limit: 50 });
      setCandidates(data);
    } catch (error) {
      console.error('Error fetching candidates:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeClass = (result?: string) => {
    if (result === 'selected') return 'status-badge selected';
    if (result === 'rejected') return 'status-badge rejected';
    return 'status-badge screening';
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  if (loading) {
    return (
      <div className="page-loading">
        <div className="spinner-large"></div>
        <p>Loading candidates...</p>
      </div>
    );
  }

  return (
    <div className="candidates-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">
            <Users size={28} />
            Candidates
          </h2>
          <p className="page-subtitle">Manage and track candidate applications</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        <button
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Candidates ({candidates.length})
        </button>
        <button
          className={`filter-tab ${filter === 'screening' ? 'active' : ''}`}
          onClick={() => setFilter('screening')}
        >
          Screening
        </button>
        <button
          className={`filter-tab ${filter === 'selected' ? 'active' : ''}`}
          onClick={() => setFilter('selected')}
        >
          Selected
        </button>
        <button
          className={`filter-tab ${filter === 'rejected' ? 'active' : ''}`}
          onClick={() => setFilter('rejected')}
        >
          Rejected
        </button>
      </div>

      {/* Candidates Grid */}
      <div className="candidates-grid">
        {candidates.length > 0 ? (
          candidates.map((candidate) => (
            <div key={candidate.id} className="candidate-card">
              <div className="candidate-card-header">
                <div className="candidate-avatar-large">
                  <Users size={24} />
                </div>
                <div className="candidate-meta">
                  <h3 className="candidate-card-name">{candidate.name}</h3>
                  <span
                    className={getStatusBadgeClass(candidate.interview_result)}
                  >
                    {candidate.interview_result || candidate.status || 'Pending'}
                  </span>
                </div>
              </div>

              <div className="candidate-card-body">
                <div className="candidate-info-row">
                  <Mail size={16} />
                  <span>{candidate.email}</span>
                </div>
                {candidate.phone && (
                  <div className="candidate-info-row">
                    <Phone size={16} />
                    <span>{candidate.phone}</span>
                  </div>
                )}
                <div className="candidate-info-row">
                  <Award size={16} />
                  <span>{candidate.experience || 'N/A'}</span>
                </div>
                {candidate.metadata && JSON.parse(candidate.metadata).currentLocation && (
                  <div className="candidate-info-row">
                    <MapPin size={16} />
                    <span>{JSON.parse(candidate.metadata).currentLocation}</span>
                  </div>
                )}
                <div className="candidate-info-row">
                  <Calendar size={16} />
                  <span>Applied: {new Date(candidate.applied_date).toLocaleDateString()}</span>
                </div>
              </div>

              <div className="candidate-card-footer">
                <div className="score-container">
                  <span className="score-label">Overall Score</span>
                  <span
                    className="score-value"
                    style={{ color: getScoreColor(candidate.overall_score || 0) }}
                  >
                    {candidate.overall_score || 0}/100
                  </span>
                </div>
                {candidate.resume_url && (
                  <a
                    href={candidate.resume_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="view-resume-btn"
                  >
                    <ExternalLink size={16} />
                    Resume
                  </a>
                )}
              </div>

              {/* Skills Tags */}
              {candidate.skills && candidate.skills.length > 0 && (
                <div className="skills-tags">
                  {candidate.skills.slice(0, 3).map((skill, index) => {
                    const skillObj = typeof skill === 'string' ? JSON.parse(skill) : skill;
                    const skillName = skillObj.name || skill;
                    return (
                      <span key={index} className="skill-tag">
                        {skillName}
                      </span>
                    );
                  })}
                  {candidate.skills.length > 3 && (
                    <span className="skill-tag more">+{candidate.skills.length - 3}</span>
                  )}
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="empty-state-large">
            <Users size={64} color="#d1d5db" />
            <h3>No Candidates Found</h3>
            <p>No candidates match your current filter</p>
          </div>
        )}
      </div>
    </div>
  );
};
