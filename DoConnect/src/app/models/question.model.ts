import { Answer } from './answer.model';
import { ImageModel } from './image.model';

export interface Question {
  questionId: number;
  questionTitle: string;
  questionText: string;
  status: string;
  createdAt: string;
  userId: number;
  user?: { username: string };
  answers?: Answer[];
  images?: ImageModel[];
}