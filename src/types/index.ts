export type Mood = 'calm' | 'thoughtful' | 'energetic' | 'curious' | 'photo';

export interface CharacterDocent {
  name: string;
  role: string;
  avatar: string;
  intro: string;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  coverImage: string;
  estimatedTime: number;
  difficulty: 'easy' | 'moderate' | 'hard';
  spotCount: number;
  region: string;
  order: number;
  color: string;
  moods: Mood[];
  docent: CharacterDocent;
}

export interface Spot {
  id: string;
  courseId: string;
  title: string;
  address: string;
  latitude: number;
  longitude: number;
  geofenceRadius: number;
  storyCard: StoryCard;
  mission: Mission;
  question: Question;
  order: number;
}

export interface StoryCard {
  title: string;
  body: string;
  imageUrl: string;
}

export interface Mission {
  title: string;
  description: string;
}

export interface Question {
  text: string;
}

export interface UserLog {
  id: string;
  spotId: string;
  courseId: string;
  missionCompleted: boolean;
  questionAnswer: string;
  photoUris: string[];
  visitedAt: string;
  unlockedAt?: string;
}

export interface TravelNote {
  courseId: string;
  courseTitle: string;
  completedSpots: number;
  totalSpots: number;
  logs: UserLog[];
  summary: string;
  createdAt: string;
}

export interface UserProfile {
  completedCourseIds: string[];
  totalVisits: number;
  preferredMoods: Mood[];
  lastVisitDate: string | null;
}

export type RootStackParamList = {
  Home: undefined;
  CourseMap: { courseId: string };
  StoryCard: { courseId: string; spotId: string; spotOrder: number };
  Mission: { courseId: string; spotId: string; spotOrder: number };
  CourseComplete: { courseId: string };
  TravelNote: { courseId: string };
};
