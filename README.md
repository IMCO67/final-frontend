Sistema BIC — Frontend
Aplicación web del Sistema BIC de Control de Etiquetas, desarrollada con React y Vite. Permite que los operadores generen, consulten y reimpriman etiquetas de producción, mientras que los administradores gestionan pedidos, empleados y etiquetas.
1. Funcionalidades
El sistema cuenta con dos roles de usuario, que ingresan desde la misma pantalla de inicio de sesión y visualizan módulos distintos.
Usuario Operador
- Generar etiqueta: seleccionar el pedido disponible, consultar los datos de producción, visualizar la etiqueta en PDF, guardarla e imprimirla.
- Reimpresiones: consultar las etiquetas generadas por el operador, verlas, editarlas, reimprimirlas y eliminarlas de acuerdo con los permisos del sistema.
- Reporte de turno: descargar el reporte de las etiquetas generadas y el avance de los pedidos trabajados.
Usuario Administrador
- Pedidos: importar pedidos desde archivos CSV o Excel, consultar su información y dar seguimiento a su estatus y avance.
- Empleados: registrar, consultar, editar y eliminar empleados.
- Etiquetas: consultar las etiquetas del sistema, verlas, editarlas, imprimirlas y exportar la información a Excel.
2. Tecnologías utilizadas
- React 18
- Vite 6
- JavaScript (ES Modules)
- Material UI y Emotion
- React Router
- Firebase Authentication (inicio de sesión con Google)
- jsPDF (generación de etiquetas PDF)
- SheetJS / xlsx (lectura y descarga de archivos Excel)
3. Requisitos previos
Para ejecutar el frontend localmente se necesita:
- Node.js y npm.
- Acceso al backend del Sistema BIC.
- Configuración de una aplicación web en Firebase con el proveedor de Google habilitado.
4. Instalación
1. Clonar el repositorio:
   git clone https://github.com/IMCO67/final-frontend.git
2. Entrar a la carpeta:
   cd final-frontend
3. Instalar las dependencias:
   npm install
5. Configuración
El frontend utiliza la variable VITE_API_URL para conocer la dirección base de la API.

Crear un archivo .env en la raíz del proyecto. Para desarrollo local:
VITE_API_URL=http://localhost:8000/api
También se incluyen los archivos .env.development y .env.production como configuraciones para los entornos correspondientes. La configuración de producción debe apuntar al dominio público del backend.
Firebase
La configuración del cliente de Firebase se encuentra en:
src/firebase.js
El proyecto Firebase configurado en el código es sistema-bic-fcb34. El backend debe utilizar credenciales de Firebase Admin SDK pertenecientes al mismo proyecto. Para permitir el inicio de sesión con Google, el proveedor Google debe estar habilitado en Firebase Authentication y el dominio desde el que se ejecuta la aplicación debe estar autorizado en la configuración de Firebase.

El inicio de sesión con Google se valida posteriormente en el backend. El correo de Google debe estar asociado al registro del empleado en la base de datos.
No se deben publicar claves privadas de Firebase Admin SDK, archivos de cuenta de servicio, contraseñas ni tokens. La configuración web de Firebase no sustituye las medidas de seguridad del backend.

6. Ejecución en desarrollo
Con el backend en ejecución y VITE_API_URL configurada, iniciar Vite:
npm run dev
Vite mostrará la dirección local de la aplicación, normalmente:
http://localhost:5173
7. Compilación para producción
Generar los archivos optimizados:
npm run build
El resultado se guarda en la carpeta:
dist/
Para probar localmente la compilación:
npm run preview
8. Comunicación con el backend
Las peticiones HTTP se centralizan en:
src/services/api.js
La función apiFetch realiza las solicitudes a la API y agrega el token JWT almacenado en la sesión mediante el encabezado:
Authorization: Bearer <token>
La función apiDownloadExcel permite descargar los reportes protegidos.

El frontend se integra con los siguientes módulos del backend:
Ruta base	Uso desde el sistema
/api/auth	Inicio de sesión con número de empleado y contraseña, inicio de sesión con Google y perfil.
/api/empleados	Administración de empleados.
/api/pedidos	Consulta, importación y eliminación de pedidos según permisos.
/api/etiquetas	Generación, consulta, edición, eliminación, reimpresión y reportes de etiquetas.
/api/dashboard	Información resumida del sistema para el panel principal.


Las operaciones disponibles dependen de la autenticación y del rol del usuario. El backend es responsable de validar los permisos.
9. Estructura principal
src/
├── components/       # Componentes reutilizables, como tablas
├── context/          # Contextos de autenticación y datos
├── layout/           # Estructura general y menú del sistema
├── pages/            # Pantallas de la aplicación
├── services/         # Comunicación con la API
├── firebase.js       # Configuración de Firebase
├── App.jsx           # Rutas y protección de pantallas
├── main.jsx          # Punto de entrada de React
└── styles.css        # Estilos generales
10. Despliegue y Docker
El proyecto debe integrarse con el backend y desplegarse en la infraestructura indicada para la entrega: una máquina virtual EC2 de AWS, con frontend y backend en contenedores, subdominios y redirección de tráfico mediante Cloudflare o un servicio equivalente.

Estado de los archivos entregados: esta versión del repositorio frontend no incluye Dockerfile ni docker-compose.yml. Por lo tanto, los comandos de Docker para el frontend deberán agregarse cuando se prepare su configuración de contenedor. No se debe considerar completado el despliegue en contenedor únicamente por generar la carpeta dist.
11. Repositorio
Frontend: https://github.com/IMCO67/final-frontend