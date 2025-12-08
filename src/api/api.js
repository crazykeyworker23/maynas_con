const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
async function fetchAPI(endpoint, options = {}) {
  const token = localStorage.getItem('authToken');
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error en la petición');
    }
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}
export async function getTipoDocumento() {
  try {
    const response = await fetch(`${API_BASE_URL}/acc/tipdoc/`);
    if (!response.ok) {
      throw new Error('No se pudo obtener los tipos de documento');
    }
    return await response.json();
  } catch (error) {
    throw error;
  }
}
export async function registerUser(userData) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/acc/register/`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
      }
    );
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.message || 'No se pudo registrar al usuario');
    }
    return data;
  } catch (error) {
    throw error;
  }
}
export async function login(email, password) {
  try {
    const response = await fetch(
      `${API_BASE_URL}/login/`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ususis_vc_ema: email,
          password: password,
        }),
      }
    );
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Credenciales inválidas');
    }
    const data = await response.json();
    localStorage.setItem('authToken', data.access);
    localStorage.setItem('refreshToken', data.refresh);
    localStorage.setItem('user', JSON.stringify({
      id: data.user_id || data.id,
      name: data.name,
      email: data.email,
      groups: data.groups || [],
      role: data.role || '',
    }));
    return {
      user: {
        id: data.user_id || data.id,
        name: data.name,
        email: data.email,
        groups: data.groups || [],
        role: data.role || '',
      },
      token: data.access,
      refresh: data.refresh,
    };
  } catch (error) {
    throw error;
  }
}
export async function register(userData) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockUser = {
        id: Date.now().toString(),
        ...userData,
      };
      const mockToken = 'mock-jwt-token-' + Date.now();
      localStorage.setItem('authToken', mockToken);
      localStorage.setItem('user', JSON.stringify(mockUser));
      resolve({ user: mockUser, token: mockToken });
    }, 1000);
  });
}
export async function logout() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
  localStorage.removeItem('refreshToken');
  return Promise.resolve();
}
export async function getCurrentUser() {
  const user = localStorage.getItem('user');
  if (user) {
    return Promise.resolve(JSON.parse(user));
  }
  return Promise.reject(new Error('No hay sesión activa'));
}
export async function getUsuarios() {
  return fetchAPI('/acc/usuarios/');
}
export async function getRoles() {
  return fetchAPI('/acc/roles/');
}
export async function getConvocatorias() {
  // El backend espera /emp/convocatorias/ y devuelve objetos con campos distintos
  const data = await fetchAPI('/emp/convocatorias/');
  // Adaptar los campos para el frontend (PanelEmpleador espera title, applicants, views, status...)
  return Array.isArray(data)
    ? data.map((c) => ({
        id: c.id,
        title: c.titulo,
        location: c.ubicacion?.distrito || '',
        type: c.tipo_contrato || '',
        salary: `${c.salario_min || ''} - ${c.salario_max || ''}`,
        description: c.descripcion,
        requirements: c.requisitos?.map(r => r.descripcion).join(', '),
        posted: c.created_at,
        applicants: c.postulantes_count || 0,
        views: c.views || 0,
        status: c.estado === 'publicada' ? 'Activa' : (c.estado || 'Borrador'),
      }))
    : [];
}
// Crear convocatoria usando el endpoint correcto y cuerpo JSON
export async function crearConvocatoria(data) {
  const token = localStorage.getItem('authToken');
  return fetch(`${API_BASE_URL}/emp/convocatorias/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
    },
    body: JSON.stringify(data),
  }).then(r => {
    if (!r.ok) throw new Error('Error al crear convocatoria');
    return r.json();
  });
}

// Publicar convocatoria
export async function publicarConvocatoria(id) {
  return fetchAPI(`/emp/convocatorias/${id}/publicar/`, {
    method: 'POST',
  });
}

// Cambiar etapa de convocatoria
export async function cambiarEtapaConvocatoria(id, etapa_id) {
  return fetchAPI(`/emp/convocatorias/${id}/cambiar-etapa/`, {
    method: 'POST',
    body: JSON.stringify({ etapa_id }),
  });
}

// Subir documento a convocatoria
export async function subirDocumentoConvocatoria(id, file, nombre) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('nombre', nombre);
  return fetch(`${API_BASE_URL}/emp/convocatorias/${id}/upload-doc/`, {
    method: 'POST',
    body: formData,
  }).then(r => r.json());
}

// Listar postulantes de convocatoria
export async function listarPostulantesConvocatoria(convocatoriaId) {
  return fetchAPI(`/emp/convocatorias/${convocatoriaId}/postulantes/`);
}

// Listar notificaciones
export async function listarNotificaciones() {
  return fetchAPI('/emp/notificaciones/');
}
