/**
 * API Service para Maynas Conecta
 * Este archivo contiene todas las funciones de API necesarias para el sistema
 * Actualmente usa datos mock/simulados, pero está listo para conectarse a un backend real
 */

// ============================================
// CONFIGURACIÓN
// ============================================

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Helper para hacer peticiones HTTP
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

// ============================================
// AUTENTICACIÓN
// ============================================

/**
 * Iniciar sesión
 * @param {string} email - Email del usuario
 * @param {string} password - Contraseña
 * @returns {Promise<{user: Object, token: string}>}
 */
export async function login(email, password) {
  // TODO: Implementar llamada real a la API
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulación de login
      if (email && password) {
        const mockUser = {
          id: '1',
          email,
          name: 'Usuario Demo',
          role: email.includes('admin') ? 'admin' : email.includes('empleador') ? 'empleador' : 'postulante',
        };
        const mockToken = 'mock-jwt-token-' + Date.now();
        
        localStorage.setItem('authToken', mockToken);
        localStorage.setItem('user', JSON.stringify(mockUser));
        
        resolve({ user: mockUser, token: mockToken });
      } else {
        reject(new Error('Credenciales inválidas'));
      }
    }, 1000);
  });
  
  // Implementación real (descomentar cuando esté listo el backend):
  // return fetchAPI('/auth/login', {
  //   method: 'POST',
  //   body: JSON.stringify({ email, password }),
  // });
}

/**
 * Registrar nuevo usuario
 * @param {Object} userData - Datos del usuario
 * @returns {Promise<{user: Object, token: string}>}
 */
export async function register(userData) {
  // TODO: Implementar llamada real a la API
  return new Promise((resolve, reject) => {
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
  
  // Implementación real:
  // return fetchAPI('/auth/register', {
  //   method: 'POST',
  //   body: JSON.stringify(userData),
  // });
}

/**
 * Cerrar sesión
 * @returns {Promise<void>}
 */
export async function logout() {
  localStorage.removeItem('authToken');
  localStorage.removeItem('user');
  
  // Implementación real:
  // return fetchAPI('/auth/logout', { method: 'POST' });
  
  return Promise.resolve();
}

/**
 * Verificar sesión actual
 * @returns {Promise<Object>} Usuario actual
 */
export async function getCurrentUser() {
  const user = localStorage.getItem('user');
  if (user) {
    return Promise.resolve(JSON.parse(user));
  }
  
  // Implementación real:
  // return fetchAPI('/auth/me');
  
  return Promise.reject(new Error('No hay sesión activa'));
}

// ============================================
// OFERTAS DE TRABAJO
// ============================================

/**
 * Obtener todas las ofertas de trabajo
 * @param {Object} filters - Filtros de búsqueda
 * @returns {Promise<Array>}
 */
export async function getJobs(filters = {}) {
  // Mock data
  const mockJobs = [
    {
      id: '1',
      title: 'Desarrollador Full Stack',
      company: 'Tech Solutions SAC',
      location: 'Iquitos',
      type: 'Tiempo Completo',
      salary: 'S/. 3,000 - S/. 4,500',
      description: 'Buscamos desarrollador con experiencia en React y Node.js',
      requirements: ['3+ años de experiencia', 'React', 'Node.js', 'MongoDB'],
      postedDate: '2025-11-01',
      category: 'Tecnología',
      status: 'activa',
    },
    {
      id: '2',
      title: 'Contador Senior',
      company: 'Contadores Asociados',
      location: 'Iquitos',
      type: 'Tiempo Completo',
      salary: 'S/. 2,500 - S/. 3,500',
      description: 'Contador colegiado con experiencia en tributación',
      requirements: ['Título de Contador', 'Colegiado', '5+ años de experiencia'],
      postedDate: '2025-11-03',
      category: 'Contabilidad',
      status: 'activa',
    },
  ];
  
  return Promise.resolve(mockJobs);
  
  // Implementación real:
  // const queryParams = new URLSearchParams(filters).toString();
  // return fetchAPI(`/jobs?${queryParams}`);
}

/**
 * Obtener una oferta de trabajo por ID
 * @param {string} jobId - ID de la oferta
 * @returns {Promise<Object>}
 */
export async function getJobById(jobId) {
  // Implementación real:
  // return fetchAPI(`/jobs/${jobId}`);
  
  return Promise.resolve({
    id: jobId,
    title: 'Oferta de Trabajo',
    company: 'Empresa Demo',
    location: 'Iquitos',
  });
}

/**
 * Crear nueva oferta de trabajo (solo empleadores)
 * @param {Object} jobData - Datos de la oferta
 * @returns {Promise<Object>}
 */
export async function createJob(jobData) {
  // Implementación real:
  // return fetchAPI('/jobs', {
  //   method: 'POST',
  //   body: JSON.stringify(jobData),
  // });
  
  return Promise.resolve({
    id: Date.now().toString(),
    ...jobData,
    postedDate: new Date().toISOString(),
    status: 'activa',
  });
}

/**
 * Actualizar oferta de trabajo
 * @param {string} jobId - ID de la oferta
 * @param {Object} jobData - Datos actualizados
 * @returns {Promise<Object>}
 */
export async function updateJob(jobId, jobData) {
  // Implementación real:
  // return fetchAPI(`/jobs/${jobId}`, {
  //   method: 'PUT',
  //   body: JSON.stringify(jobData),
  // });
  
  return Promise.resolve({ id: jobId, ...jobData });
}

/**
 * Eliminar oferta de trabajo
 * @param {string} jobId - ID de la oferta
 * @returns {Promise<void>}
 */
export async function deleteJob(jobId) {
  // Implementación real:
  // return fetchAPI(`/jobs/${jobId}`, { method: 'DELETE' });
  
  return Promise.resolve();
}

/**
 * Obtener ofertas de trabajo de un empleador
 * @param {string} employerId - ID del empleador
 * @returns {Promise<Array>}
 */
export async function getEmployerJobs(employerId) {
  // Implementación real:
  // return fetchAPI(`/employers/${employerId}/jobs`);
  
  return Promise.resolve([]);
}

// ============================================
// POSTULACIONES
// ============================================

/**
 * Postular a una oferta de trabajo
 * @param {string} jobId - ID de la oferta
 * @param {Object} applicationData - Datos de la postulación
 * @returns {Promise<Object>}
 */
export async function applyToJob(jobId, applicationData = {}) {
  // Implementación real:
  // return fetchAPI(`/jobs/${jobId}/apply`, {
  //   method: 'POST',
  //   body: JSON.stringify(applicationData),
  // });
  
  return Promise.resolve({
    id: Date.now().toString(),
    jobId,
    status: 'pendiente',
    appliedDate: new Date().toISOString(),
    ...applicationData,
  });
}

/**
 * Obtener postulaciones de un usuario
 * @param {string} userId - ID del usuario
 * @returns {Promise<Array>}
 */
export async function getUserApplications(userId) {
  // Mock data
  const mockApplications = [
    {
      id: '1',
      jobId: '1',
      jobTitle: 'Desarrollador Full Stack',
      company: 'Tech Solutions SAC',
      appliedDate: '2025-11-04',
      status: 'en_revision',
    },
    {
      id: '2',
      jobId: '2',
      jobTitle: 'Contador Senior',
      company: 'Contadores Asociados',
      appliedDate: '2025-11-03',
      status: 'pendiente',
    },
  ];
  
  return Promise.resolve(mockApplications);
  
  // Implementación real:
  // return fetchAPI(`/users/${userId}/applications`);
}

/**
 * Obtener candidatos/postulaciones de una oferta
 * @param {string} jobId - ID de la oferta
 * @returns {Promise<Array>}
 */
export async function getJobApplications(jobId) {
  // Implementación real:
  // return fetchAPI(`/jobs/${jobId}/applications`);
  
  return Promise.resolve([]);
}

/**
 * Actualizar estado de una postulación
 * @param {string} applicationId - ID de la postulación
 * @param {string} status - Nuevo estado
 * @returns {Promise<Object>}
 */
export async function updateApplicationStatus(applicationId, status) {
  // Implementación real:
  // return fetchAPI(`/applications/${applicationId}`, {
  //   method: 'PATCH',
  //   body: JSON.stringify({ status }),
  // });
  
  return Promise.resolve({ id: applicationId, status });
}

// ============================================
// PERFILES DE USUARIO
// ============================================

/**
 * Obtener perfil de usuario
 * @param {string} userId - ID del usuario
 * @returns {Promise<Object>}
 */
export async function getUserProfile(userId) {
  // Implementación real:
  // return fetchAPI(`/users/${userId}/profile`);
  
  return Promise.resolve({
    id: userId,
    name: 'Usuario Demo',
    email: 'usuario@demo.com',
    phone: '',
    bio: '',
  });
}

/**
 * Actualizar perfil de usuario
 * @param {string} userId - ID del usuario
 * @param {Object} profileData - Datos del perfil
 * @returns {Promise<Object>}
 */
export async function updateUserProfile(userId, profileData) {
  // Implementación real:
  // return fetchAPI(`/users/${userId}/profile`, {
  //   method: 'PUT',
  //   body: JSON.stringify(profileData),
  // });
  
  return Promise.resolve({ id: userId, ...profileData });
}

// ============================================
// CURRICULUM VITAE
// ============================================

/**
 * Obtener CV de un usuario
 * @param {string} userId - ID del usuario
 * @returns {Promise<Object>}
 */
export async function getUserCV(userId) {
  // Implementación real:
  // return fetchAPI(`/users/${userId}/cv`);
  
  return Promise.resolve({
    id: userId,
    personalInfo: {},
    experience: [],
    education: [],
    skills: [],
    languages: [],
  });
}

/**
 * Actualizar CV de un usuario
 * @param {string} userId - ID del usuario
 * @param {Object} cvData - Datos del CV
 * @returns {Promise<Object>}
 */
export async function updateUserCV(userId, cvData) {
  // Implementación real:
  // return fetchAPI(`/users/${userId}/cv`, {
  //   method: 'PUT',
  //   body: JSON.stringify(cvData),
  // });
  
  return Promise.resolve({ id: userId, ...cvData });
}

// ============================================
// PERFIL DE EMPRESA (EMPLEADORES)
// ============================================

/**
 * Obtener perfil de empresa
 * @param {string} employerId - ID del empleador
 * @returns {Promise<Object>}
 */
export async function getCompanyProfile(employerId) {
  // Implementación real:
  // return fetchAPI(`/employers/${employerId}/company`);
  
  return Promise.resolve({
    id: employerId,
    companyName: '',
    ruc: '',
    sector: '',
    description: '',
    website: '',
    address: '',
  });
}

/**
 * Actualizar perfil de empresa
 * @param {string} employerId - ID del empleador
 * @param {Object} companyData - Datos de la empresa
 * @returns {Promise<Object>}
 */
export async function updateCompanyProfile(employerId, companyData) {
  // Implementación real:
  // return fetchAPI(`/employers/${employerId}/company`, {
  //   method: 'PUT',
  //   body: JSON.stringify(companyData),
  // });
  
  return Promise.resolve({ id: employerId, ...companyData });
}

// ============================================
// ESTADÍSTICAS (ADMIN)
// ============================================

/**
 * Obtener estadísticas generales del sistema
 * @returns {Promise<Object>}
 */
export async function getSystemStats() {
  // Mock data
  const mockStats = {
    totalUsers: 1250,
    totalJobs: 450,
    totalApplications: 3200,
    activeJobs: 320,
    newUsersThisMonth: 85,
    newJobsThisMonth: 42,
  };
  
  return Promise.resolve(mockStats);
  
  // Implementación real:
  // return fetchAPI('/admin/stats');
}

/**
 * Obtener lista de usuarios (admin)
 * @param {Object} filters - Filtros
 * @returns {Promise<Array>}
 */
export async function getUsers(filters = {}) {
  // Implementación real:
  // const queryParams = new URLSearchParams(filters).toString();
  // return fetchAPI(`/admin/users?${queryParams}`);
  
  return Promise.resolve([]);
}

/**
 * Actualizar rol de usuario (admin)
 * @param {string} userId - ID del usuario
 * @param {string} role - Nuevo rol
 * @returns {Promise<Object>}
 */
export async function updateUserRole(userId, role) {
  // Implementación real:
  // return fetchAPI(`/admin/users/${userId}/role`, {
  //   method: 'PATCH',
  //   body: JSON.stringify({ role }),
  // });
  
  return Promise.resolve({ id: userId, role });
}

// ============================================
// FAVORITOS
// ============================================

/**
 * Agregar oferta a favoritos
 * @param {string} userId - ID del usuario
 * @param {string} jobId - ID de la oferta
 * @returns {Promise<Object>}
 */
export async function addFavorite(userId, jobId) {
  // Implementación real:
  // return fetchAPI(`/users/${userId}/favorites`, {
  //   method: 'POST',
  //   body: JSON.stringify({ jobId }),
  // });
  
  return Promise.resolve({ userId, jobId });
}

/**
 * Remover oferta de favoritos
 * @param {string} userId - ID del usuario
 * @param {string} jobId - ID de la oferta
 * @returns {Promise<void>}
 */
export async function removeFavorite(userId, jobId) {
  // Implementación real:
  // return fetchAPI(`/users/${userId}/favorites/${jobId}`, {
  //   method: 'DELETE',
  // });
  
  return Promise.resolve();
}

/**
 * Obtener ofertas favoritas de un usuario
 * @param {string} userId - ID del usuario
 * @returns {Promise<Array>}
 */
export async function getUserFavorites(userId) {
  // Implementación real:
  // return fetchAPI(`/users/${userId}/favorites`);
  
  return Promise.resolve([]);
}

// ============================================
// NOTIFICACIONES
// ============================================

/**
 * Obtener notificaciones de un usuario
 * @param {string} userId - ID del usuario
 * @returns {Promise<Array>}
 */
export async function getUserNotifications(userId) {
  // Mock data
  const mockNotifications = [
    {
      id: '1',
      type: 'application_update',
      title: 'Estado de postulación actualizado',
      message: 'Tu postulación a "Desarrollador Full Stack" está en revisión',
      read: false,
      createdAt: '2025-11-06T10:00:00Z',
    },
  ];
  
  return Promise.resolve(mockNotifications);
  
  // Implementación real:
  // return fetchAPI(`/users/${userId}/notifications`);
}

/**
 * Marcar notificación como leída
 * @param {string} notificationId - ID de la notificación
 * @returns {Promise<void>}
 */
export async function markNotificationAsRead(notificationId) {
  // Implementación real:
  // return fetchAPI(`/notifications/${notificationId}/read`, {
  //   method: 'PATCH',
  // });
  
  return Promise.resolve();
}

// ============================================
// EXPORTAR TODAS LAS FUNCIONES
// ============================================

export default {
  // Auth
  login,
  register,
  logout,
  getCurrentUser,
  
  // Jobs
  getJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  getEmployerJobs,
  
  // Applications
  applyToJob,
  getUserApplications,
  getJobApplications,
  updateApplicationStatus,
  
  // User Profile
  getUserProfile,
  updateUserProfile,
  
  // CV
  getUserCV,
  updateUserCV,
  
  // Company
  getCompanyProfile,
  updateCompanyProfile,
  
  // Admin
  getSystemStats,
  getUsers,
  updateUserRole,
  
  // Favorites
  addFavorite,
  removeFavorite,
  getUserFavorites,
  
  // Notifications
  getUserNotifications,
  markNotificationAsRead,
};
