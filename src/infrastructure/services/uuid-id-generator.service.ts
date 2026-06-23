import { Injectable } from '@angular/core';
import { IdGenerator } from '@application/ports/id-generator.port';

@Injectable()
export class UuidIdGeneratorService implements IdGenerator {
  generate(): string {
    // Simple UUID v4 implementation
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
}