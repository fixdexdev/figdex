import { existsSync } from 'node:fs';
import { join } from 'node:path';

const exts = ['webp', 'jpg', 'jpeg', 'png'];

export function figureImage(id: string, explicit?: string) {
  if (explicit) return explicit;
  for (const ext of exts) {
    const file = join(process.cwd(), 'public', 'images', 'figures', `${id}.${ext}`);
    if (existsSync(file)) return `/images/figures/${id}.${ext}`;
  }
  return undefined;
}
