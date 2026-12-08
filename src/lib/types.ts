export type StudyLevel = "L1" | "L2" | "L3" | "M1" | "M2";

export interface Profile {
  id: string;
  full_name: string;
  school: string;
  level: StudyLevel;
  bio: string;
  availability: string;
  offered_skills: string[];
  needed_skills: string[];
  created_at: string;
  updated_at?: string;
}

export type SwapStatus = "pending" | "accepted" | "declined" | "cancelled";

export interface SwapRequest {
  id: string;
  sender_id: string;
  receiver_id: string;
  topic: string;
  skill: string;
  proposed_time: string;
  duration_minutes: number;
  message: string;
  status: SwapStatus;
  created_at: string;
  updated_at?: string;
}

export interface SwapWithProfiles extends SwapRequest {
  sender: Profile;
  receiver: Profile;
}

export interface Match {
  profile: Profile;
  reciprocal: boolean;
  youCanTeach: string[];
  theyCanTeach: string[];
  overlapCount: number;
}

export interface NewSwapInput {
  topic: string;
  skill: string;
  proposed_time: string;
  duration_minutes: number;
  message: string;
}

export interface ProfileInput {
  full_name: string;
  school: string;
  level: StudyLevel;
  bio: string;
  availability: string;
  offered_skills: string[];
  needed_skills: string[];
}
