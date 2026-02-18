export interface User {
  username: string;
  password: string;
  role: 'tempguest' | 'admin';
}

export const STORAGE_KEY = 'beanStudyUsers';

const defaultAdmin: User = {
  username: 'admin',
  password: 'admin123',
  role: 'admin'
};

export function initializeUsers(): void {
  if (typeof window === 'undefined') return;
  
  const existingUsers = localStorage.getItem(STORAGE_KEY);
  if (!existingUsers) {
    const users = [defaultAdmin];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }
}

export function getUsers(): User[] {
  if (typeof window === 'undefined') {
    return [defaultAdmin];
  }
  
  initializeUsers();
  const usersJson = localStorage.getItem(STORAGE_KEY);
  if (usersJson) {
    try {
      return JSON.parse(usersJson);
    } catch (e) {
      console.error('Failed to load users from localStorage');
      return [defaultAdmin];
    }
  }
  
  return [defaultAdmin];
}

export function saveUsers(users: User[]): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  }
}

export function findUser(username: string, password: string): User | null {
  const users = getUsers();
  return users.find(u => u.username === username && u.password === password) || null;
}

export function findUserByUsername(username: string): User | null {
  const users = getUsers();
  return users.find(u => u.username === username) || null;
}

export function addUser(user: User): boolean {
  const users = getUsers();
  
  if (users.some(u => u.username === user.username)) {
    return false;
  }
  
  users.push(user);
  saveUsers(users);
  return true;
}

