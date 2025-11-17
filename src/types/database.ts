// Database types matching actual Supabase schema

export interface Job {
  id: string;
  job_id: string;
  title: string;
  department: string;
  location: string[];
  job_type: string;
  status: string;
  posted_date: string;
  applications: number;
  due_date: string;
  client_owner: string;
  hiring_mode: string;
  submission_type: string;
  experience: string;
  skills: string[];
  description: string;
  description_bullets: string[];
  client_details: string;
  organization_id: string;
  created_at: string;
  updated_at: string;
  budget?: string;
  budget_type?: string;
  notice_period?: string;
  number_of_candidates?: string;
  assigned_to?: string;
}

export interface Candidate {
  id: string;
  job_id: string;
  name: string;
  experience: string;
  match_score: number;
  applied_date: string;
  skills: string[];
  email: string;
  phone: string;
  resume_url: string;
  created_at: string;
  updated_at: string;
  metadata: string;
  skill_ratings: string;
  location?: string;
  linkedin?: string;
  github?: string;
  current_salary?: string;
  expected_salary?: string;
  organization_id: string;
  main_status_id: string;
  sub_status_id: string;
  status: string;
  overall_score: number;
  interview_date?: string;
  interview_time?: string;
  interview_location?: string;
  interview_type?: string;
  interviewer_name?: string;
  round?: string;
  reject_reason?: string;
  interview_feedback?: string;
  interview_result?: string;
  has_validated_resume: boolean;
  notice_period?: string;
}

export interface Client {
  id: string;
  display_name: string;
  client_name: string;
  address?: string;
  country?: string;
  state?: string;
  city?: string;
  postal_code?: string;
  currency: string;
  total_projects: number;
  ongoing_projects: number;
  completed_projects: number;
  active_employees: number;
  revenue: string;
  profit: string;
  status: string;
  created_at: string;
  updated_at: string;
  organization_id: string;
  service_type?: string[];
  payment_terms?: number;
  commission_type?: string;
  commission_value?: string;
  internal_contact?: string;
  billing_address?: string;
  shipping_address?: string;
  end_client?: string;
}

export interface ClientContact {
  id: string;
  client_id: string;
  name: string;
  email?: string;
  phone?: string;
  designation?: string;
  created_at: string;
  updated_at: string;
  organization_id: string;
}

export interface JobStatus {
  id: string;
  name: string;
  description: string;
  color: string;
  type: string;
  parent_id?: string;
  display_order: number;
  created_at: string;
  updated_at: string;
  organization_id: string;
}

export interface CandidateJobMapping {
  employee_id: string;
  job_id: string;
  candidate_id: string;
  main_status_id: string;
  sub_status_id: string;
  count: number;
  created_at: string;
  updated_at: string;
  candidate_owner: string;
  organization_id: string;
}

export interface CandidateActivity {
  id: string;
  candidate_id: string;
  event_type: string;
  event_data: string;
  previous_state?: string;
  new_state: string;
  created_by: string;
  created_at: string;
  organization_id: string;
}

export interface JobCandidateReport {
  job_id: string;
  candidate_id: string;
  resume_text: string;
  overall_score: number;
  matched_skills: string;
  summary: string;
  missing_or_weak_areas: string[];
  top_skills: string[];
  development_gaps: string[];
  additional_certifications: string[];
  section_wise_scoring: string;
  candidate_name: string;
  email: string;
  phone_number: string;
  github?: string;
  linkedin?: string;
  report_url: string;
  has_validated_resume: boolean;
  updated_at: string;
  organization_id: string;
}

// Dashboard stats interface
export interface DashboardStats {
  totalJobs: number;
  activeJobs: number;
  totalCandidates: number;
  totalApplications: number;
  averageScore: number;
  screeningCount: number;
  selectedCount: number;
  rejectedCount: number;
  interviewsScheduled: number;
  totalClients: number;
  recentActivities: CandidateActivity[];
}
