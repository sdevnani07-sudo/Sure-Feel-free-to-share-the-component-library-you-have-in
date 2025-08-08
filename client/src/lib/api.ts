// Mock API layer for future backend integration
export interface User {
  id: string;
  name: string;
  subtitle: string;
}

export interface Interview {
  id: string;
  title: string;
  date: string;
  duration: string;
  status: string;
  thumbnail: string;
}

export interface Clip {
  id: string;
  title: string;
  duration: string;
  category: string;
  thumbnail: string;
}

export interface LifeGraphEra {
  id: string;
  decade: string;
  title: string;
  description: string;
  color: string;
  completed: boolean;
}

export interface Person {
  id: string;
  name: string;
  relationship: string;
  color: string;
  avatar: string;
}

// Mock data imports - replace with actual API calls later
export const fetchUser = async (): Promise<User> => {
  const response = await import('@/data/user.json');
  return response.default;
};

export const fetchInterviews = async (): Promise<Interview[]> => {
  const response = await import('@/data/interviews.json');
  return response.default;
};

export const fetchClips = async (): Promise<Clip[]> => {
  const response = await import('@/data/clips.json');
  return response.default;
};

export const fetchLifeGraph = async (): Promise<LifeGraphEra[]> => {
  const response = await import('@/data/lifeGraph.json');
  return response.default;
};

export const fetchPeople = async (): Promise<Person[]> => {
  const response = await import('@/data/people.json');
  return response.default;
};
