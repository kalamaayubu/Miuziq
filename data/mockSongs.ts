export interface Song {
  id: string;
  name: string;
  artist: string;
  duration: number; // in seconds
  genre: string;
}

export const mockSongs: Song[] = [
  {
    id: '1',
    name: 'Midnight Dreams',
    artist: 'Luna Echo',
    duration: 245,
    genre: 'Electronic',
  },
  {
    id: '2',
    name: 'City Lights',
    artist: 'Neon Nights',
    duration: 198,
    genre: 'Pop',
  },
  {
    id: '3',
    name: 'Ocean Waves',
    artist: 'Coastal Breeze',
    duration: 312,
    genre: 'Ambient',
  },
  {
    id: '4',
    name: 'Electric Pulse',
    artist: 'Voltage',
    duration: 187,
    genre: 'Electronic',
  },
  {
    id: '5',
    name: 'Sunset Boulevard',
    artist: 'Golden Hour',
    duration: 223,
    genre: 'Jazz',
  },
  {
    id: '6',
    name: 'Neon Rain',
    artist: 'Cyber City',
    duration: 267,
    genre: 'Synthwave',
  },
  {
    id: '7',
    name: 'Starlight',
    artist: 'Cosmic Drift',
    duration: 289,
    genre: 'Ambient',
  },
  {
    id: '8',
    name: 'Bass Drop',
    artist: 'Thunder',
    duration: 201,
    genre: 'Electronic',
  },
  {
    id: '9',
    name: 'Velvet Sky',
    artist: 'Moonlight',
    duration: 234,
    genre: 'Pop',
  },
  {
    id: '10',
    name: 'Digital Love',
    artist: 'Future Wave',
    duration: 256,
    genre: 'Synthwave',
  },
];

export const genres = ['All', 'Electronic', 'Pop', 'Ambient', 'Jazz', 'Synthwave'];

