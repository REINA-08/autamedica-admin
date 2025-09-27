# Autamedica Admin Portal

Panel de administración para la plataforma Autamedica Healthcare Platform.

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Build para producción
npm run build

# Deploy en Cloudflare Pages
npm run deploy:cloudflare
```

## 🏗️ Arquitectura

- **Next.js 15** con App Router
- **React 18** con componentes modernos
- **@autamedica/core** - Paquete compartido con auth, UI, types
- **Supabase** - Backend y autenticación
- **Cloudflare Pages** - Hosting y deploy

## 🔗 URLs

- **Desarrollo**: http://localhost:3004
- **Producción**: https://admin.autamedica.com

## 📦 Dependencias Principales

- `@autamedica/core` - Componentes y utilidades compartidas
- `@supabase/supabase-js` - Cliente de Supabase
- `@nextui-org/react` - Componentes UI
- `recharts` - Dashboards y analytics

## 🛠️ Scripts Disponibles

- `dev` - Servidor de desarrollo en puerto 3004
- `build` - Build de Next.js
- `build:cloudflare` - Build optimizado para Cloudflare
- `deploy:cloudflare` - Deploy automático a Cloudflare Pages
- `lint` - Ejecutar ESLint
- `type-check` - Verificar tipos TypeScript

## 🔐 Funcionalidades Admin

### Gestión de Usuarios
- Dashboard de todos los usuarios
- Administración de roles y permisos
- Suspender/activar cuentas
- Logs de actividad

### Analytics y Reportes
- KPIs de la plataforma
- Métricas de uso por aplicación
- Reportes financieros
- Monitoreo de salud del sistema

### Configuración del Sistema
- Variables de entorno
- Configuración de features flags
- Gestión de notificaciones
- Backup y mantenimiento

### Compliance y Auditoría
- Logs de auditoría GDPR
- Reportes de compliance médico
- Gestión de datos sensibles
- Certificaciones de seguridad

## 🔐 Variables de Entorno

Copiar `.env.example` a `.env.local`:

```bash
cp .env.example .env.local
```

Configurar las variables necesarias para Supabase y funcionalidades admin.