# API Service - Maynas Conecta

Este directorio contiene todos los servicios de API para la plataforma Maynas Conecta.

## Estructura

```
api/
├── api.js          # Funciones de API principales
└── README.md       # Documentación
```

## Uso

### Importar funciones específicas

```javascript
import { login, getJobs, applyToJob } from './api/api.js';

// Usar las funciones
const result = await login('usuario@ejemplo.com', 'password123');
const jobs = await getJobs({ location: 'Iquitos' });
await applyToJob('job-id-123');
```

### Importar todo el módulo

```javascript
import api from './api/api.js';

// Usar con namespacing
const result = await api.login('usuario@ejemplo.com', 'password123');
const jobs = await api.getJobs();
```

## Funciones Disponibles

### 🔐 Autenticación

- `login(email, password)` - Iniciar sesión
- `register(userData)` - Registrar nuevo usuario
- `logout()` - Cerrar sesión
- `getCurrentUser()` - Obtener usuario actual

### 💼 Ofertas de Trabajo

- `getJobs(filters)` - Obtener todas las ofertas (con filtros opcionales)
- `getJobById(jobId)` - Obtener una oferta específica
- `createJob(jobData)` - Crear nueva oferta (solo empleadores)
- `updateJob(jobId, jobData)` - Actualizar oferta
- `deleteJob(jobId)` - Eliminar oferta
- `getEmployerJobs(employerId)` - Obtener ofertas de un empleador

### 📝 Postulaciones

- `applyToJob(jobId, applicationData)` - Postular a una oferta
- `getUserApplications(userId)` - Obtener postulaciones de un usuario
- `getJobApplications(jobId)` - Obtener candidatos de una oferta
- `updateApplicationStatus(applicationId, status)` - Actualizar estado de postulación

### 👤 Perfil de Usuario

- `getUserProfile(userId)` - Obtener perfil de usuario
- `updateUserProfile(userId, profileData)` - Actualizar perfil

### 📄 Curriculum Vitae

- `getUserCV(userId)` - Obtener CV de usuario
- `updateUserCV(userId, cvData)` - Actualizar CV

### 🏢 Perfil de Empresa

- `getCompanyProfile(employerId)` - Obtener perfil de empresa
- `updateCompanyProfile(employerId, companyData)` - Actualizar perfil de empresa

### 📊 Estadísticas (Admin)

- `getSystemStats()` - Obtener estadísticas del sistema
- `getUsers(filters)` - Obtener lista de usuarios
- `updateUserRole(userId, role)` - Actualizar rol de usuario

### ⭐ Favoritos

- `addFavorite(userId, jobId)` - Agregar oferta a favoritos
- `removeFavorite(userId, jobId)` - Remover oferta de favoritos
- `getUserFavorites(userId)` - Obtener ofertas favoritas

### 🔔 Notificaciones

- `getUserNotifications(userId)` - Obtener notificaciones
- `markNotificationAsRead(notificationId)` - Marcar como leída

## Estado Actual

⚠️ **Importante**: Actualmente todas las funciones usan **datos mock/simulados**. 

El código está preparado para conectarse a un backend real siguiendo estos pasos:

1. Configurar la URL del backend en las variables de entorno:
   ```
   VITE_API_URL=https://api.maynasconecta.com
   ```

2. Descomentar las implementaciones reales en cada función (están marcadas con comentarios)

3. El sistema de autenticación JWT ya está implementado - los tokens se guardan automáticamente en localStorage

## Ejemplos de Uso

### Ejemplo 1: Login y obtener ofertas

```javascript
import { login, getJobs } from './api/api.js';

async function iniciarSesion() {
  try {
    const { user, token } = await login('usuario@ejemplo.com', 'password123');
    console.log('Usuario logueado:', user);
    
    // Ahora podemos obtener ofertas
    const ofertas = await getJobs({ location: 'Iquitos', type: 'Tiempo Completo' });
    console.log('Ofertas encontradas:', ofertas);
  } catch (error) {
    console.error('Error:', error.message);
  }
}
```

### Ejemplo 2: Crear oferta (Empleador)

```javascript
import { createJob } from './api/api.js';

async function crearOferta() {
  const nuevaOferta = {
    title: 'Desarrollador Frontend',
    company: 'Mi Empresa SAC',
    location: 'Iquitos',
    type: 'Tiempo Completo',
    salary: 'S/. 3,000 - S/. 4,000',
    description: 'Buscamos desarrollador con experiencia en React',
    requirements: ['React', 'TypeScript', '2+ años de experiencia'],
    category: 'Tecnología',
  };
  
  const oferta = await createJob(nuevaOferta);
  console.log('Oferta creada:', oferta);
}
```

### Ejemplo 3: Postular a oferta

```javascript
import { applyToJob, getUserApplications } from './api/api.js';

async function postularAOferta(jobId) {
  try {
    // Postular
    const postulacion = await applyToJob(jobId, {
      coverLetter: 'Estoy muy interesado en esta posición...',
    });
    console.log('Postulación enviada:', postulacion);
    
    // Ver mis postulaciones
    const userId = '123'; // ID del usuario actual
    const misPostulaciones = await getUserApplications(userId);
    console.log('Mis postulaciones:', misPostulaciones);
  } catch (error) {
    console.error('Error:', error.message);
  }
}
```

## Notas de Desarrollo

- Todas las funciones retornan **Promesas**
- Los errores deben manejarse con try/catch o .catch()
- La autenticación se maneja automáticamente mediante tokens en localStorage
- Los filtros son opcionales en las funciones de búsqueda

## Próximos Pasos

1. [ ] Integrar con backend real (Supabase/Node.js/etc)
2. [ ] Implementar manejo de errores más robusto
3. [ ] Agregar paginación a las listas
4. [ ] Implementar caché para mejorar rendimiento
5. [ ] Agregar validación de datos antes de enviar
6. [ ] Implementar retry logic para peticiones fallidas
7. [ ] Agregar soporte para subida de archivos (CV, fotos de perfil)
