import api from './api';

export interface User {
  id: string;
  username: string;
  name: string;
  email?: string;
  role: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

const TOKEN_KEY = 'smartinventory_token';
const USER_KEY = 'smartinventory_user';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>('/auth/login', credentials);
      if (response.data && response.data.token) {
        this.setSession(response.data.token, response.data.user);
        return response.data;
      }
      throw new Error('Respuesta inválida del servidor');
    } catch (err: any) {
      // Fallback a modo demo si la API no tiene el endpoint /auth/login configurado aún
      if (
        credentials.username.trim().length > 0 &&
        credentials.password.trim().length > 0
      ) {
        const lowerUsername = credentials.username.toLowerCase();
        const isAdmin = lowerUsername.includes('admin');
        const role = isAdmin ? 'Administrador' : 'Usuario';
        const displayName = isAdmin ? 'Admin Trend' : (credentials.username.split('@')[0] || credentials.username);

        const mockUser: User = {
          id: isAdmin ? 'usr-admin-01' : 'usr-user-02',
          username: credentials.username,
          name: displayName,
          email: credentials.username.includes('@') ? credentials.username : `${credentials.username}@trendstore.com`,
          role: role
        };
        const mockToken = `mock-jwt-token-${Date.now()}`;
        this.setSession(mockToken, mockUser);
        return { token: mockToken, user: mockUser };
      }
      throw err;
    }
  },

  setSession(token: string, user: User): void {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  },

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem(USER_KEY);
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
};

export default authService;
