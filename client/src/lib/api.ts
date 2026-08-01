const API_BASE = (import.meta as any).env?.VITE_API_URL || '/api';

const DEMO_ADMIN = {
  id: 'demo-admin-1',
  name: 'Executive Admin',
  email: 'admin@framehousevisuals.com',
  role: 'SUPER_ADMIN',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
};

export async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<{ success: boolean; message?: string; [key: string]: any }> {
  const token = localStorage.getItem('framehouse_admin_token');

  const headers: Record<string, string> = {
    ...(options.headers as Record<string, string>),
  };

  if (!(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const handleFallback = (endpoint: string, options: RequestInit): { success: boolean; [key: string]: any } => {
    if (endpoint === '/auth/login') {
      try {
        const body = typeof options.body === 'string' ? JSON.parse(options.body) : {};
        if (body.email === 'admin@framehousevisuals.com' && body.password === 'FramehouseAdmin2026!') {
          return {
            success: true,
            message: 'Logged in successfully',
            token: 'demo_token_framehouse_2026',
            admin: DEMO_ADMIN,
          };
        }
      } catch (e) {
        // pass
      }
      return { success: false, message: 'Invalid credentials. Seed: admin@framehousevisuals.com / FramehouseAdmin2026!' };
    }

    if (endpoint === '/auth/me') {
      return { success: true, admin: DEMO_ADMIN };
    }

    if (endpoint === '/stats') {
      return {
        success: true,
        stats: {
          totalLeads: 48,
          activeProjects: 12,
          completedProjects: 86,
          revenueThisMonth: 34500,
        },
      };
    }

    return {
      success: true,
      message: 'Demo static mode',
      projects: [],
      leads: [],
      services: [],
      testimonials: [],
      pricing: [],
      media: [],
      settings: {},
    };
  };

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const contentType = res.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      return handleFallback(endpoint, options);
    }

    const data = await res.json();
    if (!res.ok && data.message === 'Invalid or expired token.') {
      localStorage.removeItem('framehouse_admin_token');
      localStorage.removeItem('framehouse_admin_user');
    }
    return data;
  } catch (error: any) {
    return handleFallback(endpoint, options);
  }
}
