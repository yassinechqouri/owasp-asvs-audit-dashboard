export interface Requirement {
  id: string;
  description: string;
  level: 'L1' | 'L2' | 'L3';
  selected: boolean;
}

export interface Category {
  name: string;
  requirements: Requirement[];
}