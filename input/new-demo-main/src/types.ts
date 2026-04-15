export type View = 'home' | 'camera' | 'museum';

export interface CapturedItem {
  id: string;
  type: 'art' | 'plant' | 'animal' | 'artifact' | 'architecture';
  name: string;
  image: string;
  timestamp: number;
}

export interface MuseumBook {
  id: string;
  title: string;
  category: CapturedItem['type'];
  coverImage: string;
  volumes: number;
}
