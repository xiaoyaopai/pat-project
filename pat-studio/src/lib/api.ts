const API_BASE = '/api';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${url}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || 'Request failed');
  }
  return res.json();
}

export interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  gender: string;
  location: string;
  distance: string;
  status: string;
  tags: string[];
  story: string | null;
  image: string | null;
  images?: string[];
  requirements?: { title: string; desc: string; icon: string }[];
}

export interface Post {
  id: string;
  author: string;
  avatar: string;
  time: string;
  location: string;
  content: string;
  images: string[];
  likes: number;
  comments: number;
}

export interface Message {
  id: string;
  sender: string;
  content: string;
  time: string;
  unread: boolean;
  type?: string;
  avatar?: string;
}

export interface UserProfile {
  name: string;
  id: string;
  role: string;
  title: string;
  avatar: string;
  stats: { likes: number; followers: number; moments: number };
}

export interface Application {
  id: string;
  petName: string;
  petBreed: string;
  petAge: string;
  petStatus: string;
  petImage: string;
  status: string;
  step: number;
  name: string;
  createdAt: string;
}

export interface Favorite {
  favoriteId: string;
  id: string;
  name: string;
  breed: string;
  age: string;
  gender: string;
  location: string;
  image: string;
  status: string;
}

export interface MyPet {
  id: string;
  name: string;
  breed: string;
  date: string;
  status: string;
  image: string;
}

export const api = {
  pets: {
    list: (search?: string) => request<Pet[]>(`/pets${search ? `?search=${encodeURIComponent(search)}` : ''}`),
    get: (id: string) => request<Pet>(`/pets/${id}`),
  },

  posts: {
    list: () => request<Post[]>('/posts'),
    create: (data: { content: string; location?: string; images?: string[] }) =>
      request<any>('/posts', { method: 'POST', body: JSON.stringify(data) }),
    like: (id: string) =>
      request<{ liked: boolean }>(`/posts/${id}/like`, { method: 'POST' }),
  },

  messages: {
    list: () => request<Message[]>('/messages'),
    markRead: (id: string) =>
      request<any>(`/messages/${id}/read`, { method: 'PUT' }),
  },

  users: {
    profile: () => request<UserProfile>('/users/profile'),
    follow: (id: string) =>
      request<{ following: boolean }>(`/users/${id}/follow`, { method: 'POST' }),
  },

  applications: {
    list: () => request<Application[]>('/applications'),
    create: (data: { petId: string; name: string; phone: string; city: string; housing: string; experience: string }) =>
      request<any>('/applications', { method: 'POST', body: JSON.stringify(data) }),
  },

  favorites: {
    list: () => request<Favorite[]>('/favorites'),
    add: (petId: string) =>
      request<any>('/favorites', { method: 'POST', body: JSON.stringify({ petId }) }),
    remove: (petId: string) =>
      request<any>(`/favorites/${petId}`, { method: 'DELETE' }),
    check: (petId: string) =>
      request<{ isFavorited: boolean }>(`/favorites/check/${petId}`),
  },

  feedback: {
    create: (data: { type: string; content: string; contact?: string }) =>
      request<any>('/feedback', { method: 'POST', body: JSON.stringify(data) }),
  },

  agreements: {
    create: (data: { applicationId?: string; signatureData?: string; agreed: boolean }) =>
      request<any>('/agreements', { method: 'POST', body: JSON.stringify(data) }),
  },

  myPets: {
    list: () => request<MyPet[]>('/my-pets'),
    create: (data: { name: string; breed: string; adoptionDate: string; healthStatus: string; image?: string }) =>
      request<any>('/my-pets', { method: 'POST', body: JSON.stringify(data) }),
  },
};
