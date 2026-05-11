export interface User {
  id: string;
  name: string;
  xp: number;
  streak: number;
  current_level: number;
  goal: string;
  time_commitment: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

export interface Challenge {
  id: string;
  module_id: string;
  title: string;
  description: string[];
  starter_code: string;
  expected_output_or_logic: string;
  xp_reward: number;
  order_index: number;
  type: "code" | "concept" | "guide";
  guide_content?: any;
}

export interface Progress {
  user_id: string;
  challenge_id: string;
  completed: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
}
