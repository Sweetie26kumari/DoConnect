import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ImageService {
  getImageUrl(path: string): string {
    return `http://localhost:5000${path}`;
  }
}