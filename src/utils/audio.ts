import fs from 'node:fs';
import path from 'node:path';

export interface AudioAsset {
  src: string;
  cuesSrc: string | null;
}

export function getAudioAsset(collection: 'blog' | 'thoughts', slug: string): AudioAsset | null {
  const mp3Relative = `audio/${collection}/${slug}.mp3`;
  const mp3Disk = path.join(process.cwd(), 'public', mp3Relative);
  if (!fs.existsSync(mp3Disk)) return null;

  const jsonRelative = `audio/${collection}/${slug}.json`;
  const jsonDisk = path.join(process.cwd(), 'public', jsonRelative);
  return {
    src: `/${mp3Relative}`,
    cuesSrc: fs.existsSync(jsonDisk) ? `/${jsonRelative}` : null,
  };
}
