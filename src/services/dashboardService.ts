import { supabaseChatbot as supabase } from '../lib/supabaseChatbot';
import { DashboardStats, Job, Candidate, Client, JobStatus, CandidateActivity } from '../types/database';

export class DashboardService {
  // Get comprehensive dashboard statistics
  static async getDashboardStats(): Promise<DashboardStats> {
    try {
      // Fetch counts in parallel
      const [
        { count: jobCount },
        { count: candidateCount },
        { count: clientCount },
      ] = await Promise.all([
        supabase.from('hr_jobs').select('*', { count: 'exact', head: true }),
        supabase.from('hr_job_candidates').select('*', { count: 'exact', head: true }),
        supabase.from('hr_clients').select('*', { count: 'exact', head: true }),
      ]);

      // Get active jobs
      const { count: activeJobCount } = await supabase
        .from('hr_jobs')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'Active');

      // Get candidates with scores and statuses
      const { data: candidates } = await supabase
        .from('hr_job_candidates')
        .select('overall_score, status, interview_result')
        .not('overall_score', 'is', null);

      const averageScore = candidates && candidates.length > 0
        ? candidates.reduce((sum, c) => sum + (c.overall_score || 0), 0) / candidates.length
        : 0;

      const screeningCount = candidates?.filter(c => c.status === 'Screening').length || 0;
      const selectedCount = candidates?.filter(c => c.interview_result === 'selected').length || 0;
      const rejectedCount = candidates?.filter(c => c.interview_result === 'rejected').length || 0;

      // Get upcoming interviews
      const { count: interviewsScheduled } = await supabase
        .from('hr_job_candidates')
        .select('*', { count: 'exact', head: true })
        .not('interview_date', 'is', null)
        .gte('interview_date', new Date().toISOString().split('T')[0]);

      // Get recent activities
      const { data: recentActivities } = await supabase
        .from('hr_candidate_activity')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);

      return {
        totalJobs: jobCount || 0,
        activeJobs: activeJobCount || 0,
        totalCandidates: candidateCount || 0,
        totalApplications: candidateCount || 0,
        averageScore: Math.round(averageScore * 10) / 10,
        screeningCount,
        selectedCount,
        rejectedCount,
        interviewsScheduled: interviewsScheduled || 0,
        totalClients: clientCount || 0,
        recentActivities: recentActivities || [],
      };
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      throw error;
    }
  }

  // Get all jobs with filters
  static async getJobs(filters?: { status?: string; limit?: number }): Promise<Job[]> {
    try {
      let query = supabase.from('hr_jobs').select('*').order('posted_date', { ascending: false });

      if (filters?.status) {
        query = query.eq('status', filters.status);
      }

      if (filters?.limit) {
        query = query.limit(filters.limit);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching jobs:', error);
      return [];
    }
  }

  // Get all candidates with filters
  static async getCandidates(filters?: {
    status?: string;
    jobId?: string;
    minScore?: number;
    limit?: number;
  }): Promise<Candidate[]> {
    try {
      let query = supabase
        .from('hr_job_candidates')
        .select('*')
        .order('applied_date', { ascending: false });

      if (filters?.status) {
        query = query.eq('status', filters.status);
      }

      if (filters?.jobId) {
        query = query.eq('job_id', filters.jobId);
      }

      if (filters?.minScore) {
        query = query.gte('overall_score', filters.minScore);
      }

      if (filters?.limit) {
        query = query.limit(filters.limit);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching candidates:', error);
      return [];
    }
  }

  // Get top candidates by score
  static async getTopCandidates(limit: number = 10): Promise<Candidate[]> {
    try {
      const { data, error } = await supabase
        .from('hr_job_candidates')
        .select('*')
        .not('overall_score', 'is', null)
        .order('overall_score', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching top candidates:', error);
      return [];
    }
  }

  // Get clients
  static async getClients(): Promise<Client[]> {
    try {
      const { data, error } = await supabase
        .from('hr_clients')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching clients:', error);
      return [];
    }
  }

  // Get job statuses
  static async getJobStatuses(): Promise<JobStatus[]> {
    try {
      const { data, error } = await supabase
        .from('job_statuses')
        .select('*')
        .order('display_order', { ascending: true });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching job statuses:', error);
      return [];
    }
  }

  // Get candidate pipeline stats (grouped by status)
  static async getCandidatePipeline(): Promise<{ status: string; count: number; color: string }[]> {
    try {
      const { data: candidates } = await supabase
        .from('hr_job_candidates')
        .select('status, main_status_id');

      const { data: statuses } = await supabase
        .from('job_statuses')
        .select('id, name, color')
        .eq('type', 'main');

      const statusMap = new Map(statuses?.map(s => [s.id, { name: s.name, color: s.color }]) || []);

      const pipeline = candidates?.reduce((acc, candidate) => {
        const statusInfo = statusMap.get(candidate.main_status_id);
        const statusName = statusInfo?.name || candidate.status || 'Unknown';
        const statusColor = statusInfo?.color || '#gray';

        const existing = acc.find(item => item.status === statusName);
        if (existing) {
          existing.count++;
        } else {
          acc.push({ status: statusName, count: 1, color: statusColor });
        }
        return acc;
      }, [] as { status: string; count: number; color: string }[]);

      return pipeline || [];
    } catch (error) {
      console.error('Error fetching candidate pipeline:', error);
      return [];
    }
  }

  // Search across all tables
  static async globalSearch(query: string): Promise<{
    jobs: Job[];
    candidates: Candidate[];
    clients: Client[];
  }> {
    try {
      const searchPattern = `%${query}%`;

      const [jobsRes, candidatesRes, clientsRes] = await Promise.all([
        supabase
          .from('hr_jobs')
          .select('*')
          .or(`title.ilike.${searchPattern},job_id.ilike.${searchPattern}`)
          .limit(5),
        supabase
          .from('hr_job_candidates')
          .select('*')
          .or(`name.ilike.${searchPattern},email.ilike.${searchPattern}`)
          .limit(5),
        supabase
          .from('hr_clients')
          .select('*')
          .or(`client_name.ilike.${searchPattern},display_name.ilike.${searchPattern}`)
          .limit(5),
      ]);

      return {
        jobs: jobsRes.data || [],
        candidates: candidatesRes.data || [],
        clients: clientsRes.data || [],
      };
    } catch (error) {
      console.error('Error in global search:', error);
      return { jobs: [], candidates: [], clients: [] };
    }
  }
}
