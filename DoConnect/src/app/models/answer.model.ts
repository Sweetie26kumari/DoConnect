import { ImageModel } from './image.model';

export interface Answer {
  answerId: number;
  answerText: string;
  status: string;
  createdAt: string;
  userId: number;
  questionId: number;
  user?: { username: string };
  images?: ImageModel[];
}