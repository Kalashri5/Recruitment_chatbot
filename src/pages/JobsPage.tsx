import React, { useState, useEffect } from 'react';
import { Briefcase, MapPin, Clock, Users, DollarSign, Calendar } from 'lucide-react';
import { DashboardService } from '../services/dashboardService';
import { Job } from '../types/database';
import './JobsPage.css';

export const JobsPage: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'Active' | 'Closed'>('all');

  useEffect(() => {
    fetchJobs();
  }, [filter]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const filters = filter === 'all' ? {} : { status: filter };
      const data = await DashboardService.getJobs(filters);
      setJobs(data);
    } catch (error) {
      console.error('Error fetching jobs:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeClass = (status: string) => {
    if (status === 'Active') return 'job-status-badge active';
    if (status === 'Closed') return 'job-status-badge closed';
    return 'job-status-badge';
  };

  if (loading) {
    return (
      <div className="page-loading">
        <div className="spinner-large"></div>
        <p>Loading jobs...</p>
      </div>
    );
  }

  return (
    <div className="jobs-page">
      <div className="page-header">
        <div>
          <h2 className="page-title">
            <Briefcase size={28} />
            Job Openings
          </h2>
          <p className="page-subtitle">Manage job postings and track applications</p>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="filter-tabs">
        <button
          className={`filter-tab ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Jobs ({jobs.length})
        </button>
        <button
          className={`filter-tab ${filter === 'Active' ? 'active' : ''}`}
          onClick={() => setFilter('Active')}
        >
          Active
        </button>
        <button
          className={`filter-tab ${filter === 'Closed' ? 'active' : ''}`}
          onClick={() => setFilter('Closed')}
        >
          Closed
        </button>
      </div>

      {/* Jobs List */}
      <div className="jobs-list">
        {jobs.length > 0 ? (
          jobs.map((job) => (
            <div key={job.id} className="job-card">
              <div className="job-card-header">
                <div className="job-icon">
                  <Briefcase size={24} />
                </div>
                <div className="job-title-section">
                  <h3 className="job-title">{job.title}</h3>
                  <p className="job-id">ID: {job.job_id}</p>
                </div>
                <span className={getStatusBadgeClass(job.status)}>{job.status}</span>
              </div>

              <div className="job-card-body">
                <div className="job-details-grid">
                  <div className="job-detail-item">
                    <MapPin size={16} />
                    <span>{job.location.join(', ')}</span>
                  </div>
                  <div className="job-detail-item">
                    <Clock size={16} />
                    <span>{job.job_type}</span>
                  </div>
                  <div className="job-detail-item">
                    <Users size={16} />
                    <span>{job.applications || 0} Applications</span>
                  </div>
                  <div className="job-detail-item">
                    <Calendar size={16} />
                    <span>Posted: {new Date(job.posted_date).toLocaleDateString()}</span>
                  </div>
                  {job.budget && (
                    <div className="job-detail-item">
                      <DollarSign size={16} />
                      <span>₹{parseInt(job.budget).toLocaleString()}</span>
                    </div>
                  )}
                  <div className="job-detail-item">
                    <Briefcase size={16} />
                    <span>{job.department}</span>
                  </div>
                </div>

                {/* Skills */}
                {job.skills && job.skills.length > 0 && (
                  <div className="job-skills">
                    <p className="skills-label">Required Skills:</p>
                    <div className="skills-tags">
                      {job.skills.slice(0, 5).map((skill, index) => (
                        <span key={index} className="skill-tag">
                          {skill}
                        </span>
                      ))}
                      {job.skills.length > 5 && (
                        <span className="skill-tag more">+{job.skills.length - 5}</span>
                      )}
                    </div>
                  </div>
                )}

                {/* Description */}
                <div className="job-description">
                  <p>{job.description.substring(0, 200)}...</p>
                </div>
              </div>

              <div className="job-card-footer">
                <div className="job-client-info">
                  <span className="client-label">Client:</span>
                  <span className="client-name">{job.client_owner}</span>
                </div>
                <button className="view-details-btn">View Details</button>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state-large">
            <Briefcase size={64} color="#d1d5db" />
            <h3>No Jobs Found</h3>
            <p>No job postings match your current filter</p>
          </div>
        )}
      </div>
    </div>
  );
};
