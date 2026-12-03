# Sistema BIC — Control de Etiquetas de Producción (Frontend)

Aplicación web desarrollada en **React + Vite** para la gestión integral de pedidos, control de etiquetas de producción por caja, bitácora de auditoría y reportes de turno para planta.

- **Aplicación en producción:** [https://hornian.jorgeup.fun](https://hornian.jorgeup.fun)
- **API en producción:** `https://hornian.jorgeup.fun/api`
- **Repositorio Backend:** `https://github.com/IMCO67/final-backend`

---

## Credenciales de Prueba

El sistema cuenta con dos roles precargados en la base de datos para evaluar los distintos niveles de acceso:

| Rol | Número de Empleado | Contraseña | Permisos principales |
| :--- | :--- | :--- | :--- |
| **Administrador** | `1001` | `admin123` | Dashboard ejecutivo, CRUD de empleados, importación/eliminación de pedidos, bitácora de auditoría y exportación general a Excel. |
| **Operador** | `2001` | `operador123` | Consulta de pedidos, generación/edición/reimpresión de etiquetas por caja, impresión en PDF y reportes de turno. |

> **Inicio de sesión con Google:** También está habilitado mediante Firebase Auth. Por seguridad, el correo de Google debe estar previamente registrado en la colección de `Empleados` por un Administrador.

---

## Stack Tecnológico

- **Framework:** React 18 + Vite 6
- **Interfaz de Usuario:** Material UI (MUI v6) + Emotion
- **Enrutamiento:** React Router DOM v6
- **Autenticación:** JWT (Bearer Token) + Firebase Authentication (Google Sign-In)
- **Exportación y Documentos:** `jsPDF` (impresión de etiquetas) y `xlsx` (manejo de hojas de cálculo)
- **Despliegue:** AWS EC2 + Nginx (SPA routing y proxy inverso) + Cloudflare (HTTPS/SSL)

---

## Funcionalidades Principales

1. **Autenticación Dual:** Inicio de sesión por número de empleado/contraseña y acceso federado con Google.
2. **Dashboard Administrativo:** Indicadores globales de producción, avance de pedidos y conteo de etiquetas.
3. **Gestión de Empleados:** Alta, edición, consulta y baja de personal con asignación de turno (`Matutino`, `Vespertino`, `Nocturno`) y rol (`Administrador`, `Operador`).
4. **Gestión e Importación de Pedidos:** Carga masiva de pedidos desde archivos Excel (`.xlsx`) con cálculo automático de cajas y seguimiento de estatus (`no iniciada`, `progreso`, `terminado`).
5. **Control de Etiquetas y Auditoría:** Generación de etiquetas por caja con prevención de duplicados, reimpresión con motivo registrado, reportes de turno y exportación a Excel.

---

## Instalación y Ejecución Local

### Requisitos previos
- Node.js v20 o superior
- Backend corriendo en `http://localhost:8000`

### Pasos
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/IMCO67/final-frontend.git
   cd final-frontend
   ```
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Configurar variables de entorno en la raíz del proyecto:
   - Crear `.env.development` para desarrollo local:
     ```env
     VITE_API_URL=http://localhost:8000/api
     ```
   - Crear `.env.production` para compilación de producción:
     ```env
     VITE_API_URL=https://hornian.jorgeup.fun/api
     ```
4. Iniciar servidor de desarrollo:
   ```bash
   npm run dev
   ```
5. Para generar el paquete de producción (`dist/`):
   ```bash
   npm run build
   ```