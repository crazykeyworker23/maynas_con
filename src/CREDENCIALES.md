# 🔐 Credenciales del Sistema - Maynas Conecta

## Sistema de Autenticación Automática

El sistema detecta automáticamente el tipo de cuenta basándose en las credenciales ingresadas. **No es necesario seleccionar el tipo de cuenta manualmente.**

---

## Credenciales de Prueba

### 🛡️ Administrador

```
Email:      admin@maynasconecta.com
Contraseña: Admin2024*
```

**Características:**
- ✅ Detección automática por credenciales
- ✅ Panel de control con funcionalidades administrativas completas
- ✅ Sin opción de registro público
- ✅ Gestión de usuarios, ofertas y contenido de la plataforma

---

### 👤 Postulante

```
Email:      postulante@test.com
Contraseña: test123
```

**Características:**
- ✅ Puede registrarse libremente desde la página pública
- ✅ Acceso a búsqueda de empleo
- ✅ Creación y gestión de CV profesional
- ✅ Postulaciones a ofertas de trabajo
- ✅ Seguimiento de aplicaciones

---

### 🏢 Empleador

```
Email:      empleador@test.com
Contraseña: test123
```

**Características:**
- ✅ Puede registrarse libremente desde la página pública
- ✅ Publicación de ofertas de trabajo
- ✅ Gestión de candidatos y postulaciones
- ✅ Reportes y analíticas
- ✅ Perfil de empresa

---

## Flujo de Inicio de Sesión

1. **Abrir diálogo**: Click en "Iniciar Sesión"
2. **Ingresar credenciales**: Solo email y contraseña
3. **Autenticación automática**: El sistema detecta tu tipo de cuenta
4. **Redirección**: Acceso directo a tu dashboard correspondiente

### 🎯 Ventajas del Sistema Automático

- ✅ **Más simple**: No necesitas recordar si eres postulante o empleador
- ✅ **Más rápido**: Menos clics para iniciar sesión
- ✅ **Más seguro**: El backend determina los permisos automáticamente
- ✅ **Mejor UX**: Proceso intuitivo y sin fricciones

> 💡 **Nota Importante**: No hay selector de tipo de cuenta en el login. El sistema lo identifica automáticamente basándose en tus credenciales.

---

## 🔄 Comportamiento en Desarrollo vs Producción

### Modo Desarrollo (Actual)

```javascript
// Credenciales hardcodeadas en el frontend
const ADMIN_CREDENTIALS = {
  email: "admin@maynasconecta.com",
  password: "Admin2024*"
};

const MOCK_USERS = {
  "postulante@test.com": { password: "test123", role: "postulante" },
  "empleador@test.com": { password: "test123", role: "empleador" }
};
```

### Modo Producción (Recomendado)

```javascript
// El backend valida y retorna el tipo de usuario
const response = await fetch('/api/auth/login', {
  method: 'POST',
  body: JSON.stringify({ email, password })
});

const { user, token, role } = await response.json();
// El sistema redirige según el role retornado por el backend
```

---

## ⚠️ Notas de Seguridad

En un entorno de producción:

1. ❌ **NO usar credenciales hardcodeadas** en el frontend
2. ✅ **Validar todo en el backend** con base de datos
3. ✅ **Usar variables de entorno** para configuración sensible
4. ✅ **Implementar JWT o OAuth** para sesiones
5. ✅ **Hash de contraseñas** con bcrypt o similar
6. ✅ **Rate limiting** para prevenir ataques de fuerza bruta
7. ✅ **HTTPS** obligatorio en producción
8. ✅ **Validación de entrada** en todos los endpoints

---

## 📝 Resumen Rápido

| Tipo | Email | Contraseña | Acceso |
|------|-------|-----------|---------|
| 🛡️ Admin | `admin@maynasconecta.com` | `Admin2024*` | Dashboard Admin |
| 👤 Postulante | `postulante@test.com` | `test123` | Dashboard Postulante |
| 🏢 Empleador | `empleador@test.com` | `test123` | Dashboard Empleador |

---

**Fecha de creación:** Octubre 31, 2025  
**Plataforma:** Maynas Conecta - Sistema de Empleo Profesional  
**Versión del Sistema:** 2.0 - Autenticación Automática
