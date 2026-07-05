#   Panel de Gestión y Pedidos

¡Bienvenido al repositorio de taller-yeison. Esta es una aplicación web full-stack diseñada con un enfoque completamente responsivo y adaptada para dispositivos móviles. Permite la gestión integral de productos, la creación de usuarios con roles específicos (Clientes y Administradores) y un flujo completo de carrito de compras y pedidos.

---

##  Descripción del Proyecto

Este proyecto es una plataforma de comercio electrónico que resuelve las necesidades tanto del consumidor final como del administrador del negocio. 

### Características principales:
* ** Diseño Mobile-First y Responsivo:** Todo el sistema visual (catálogo, carrito, formularios de registro) está optimizado mediante Tailwind CSS para ofrecer una experiencia fluida en smartphones, tablets y computadoras.
* ** Carrito de Compras Dinámico: Permite añadir productos, controlar el stock disponible en tiempo real, actualizar cantidades directamente desde interfaces móviles y calcular subtotales y costos de envío de forma automática.
* ** Gestión de Roles : Módulo administrativo dedicado a la creación y asignación de perfiles (Clientes y Administradores) conectándose a endpoints específicos de autenticación de forma segura.
* ** Inventario en Tiempo Real:** Panel de administración para realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre los productos de la tienda.

---

##  Tecnologías Utilizadas

* **Frontend:** React.js, Tailwind CSS, Axios, Context API / Hooks (`useState`, `useEffect`).
* **Backend (API):** Node.js, Express (conectado a `http://localhost:3001`).

---


# Navega a la carpeta del frontend (si aplica, o quédate en la raíz)
cd [nombre-de-la-carpeta-del-proyecto]

## 🚀 Instrucciones de Instalación y Ejecución Paso a Paso

Sigue detenidamente estos pasos para configurar la base de datos MySQL, el entorno de desarrollo y poner en marcha la aplicación.

### 📋 Prerrequisitos
Antes de comenzar, asegúrate de tener instalado en tu equipo:
* **Node.js** (Versión 18 o superior recomendada)
* **MySQL Server** (Ya sea local, mediante [XAMPP](https://www.apachefriends.org/), o [MySQL Workbench](https://www.mysql.com/products/workbench/))
* **Git** para clonar el repositorio.

---

### 🗄️ Paso 1: Configuración de la Base de Datos (MySQL)

Las tablas y relaciones se generan de manera automática gracias a la configuración interna de la API. Solo necesitas crear el contenedor de la base de datos siguiendo estos pasos:

1. **Abrir tu gestor de MySQL:** Inicia tu servidor MySQL (por ejemplo, encendiendo el módulo MySQL en el panel de XAMPP) y abre tu cliente favorito (MySQL Workbench, phpMyAdmin o la consola).
2. **Crear el esquema:** Ejecuta la siguiente sentencia SQL para crear la base de datos vacía:
   ```sql
   CREATE DATABASE cristian606;
   
# para desplegar el react
npm run dev
# para la api
npm start

Credenciales de Prueba
Para facilitar la evaluación de las diferentes interfaces y flujos basados en roles, utiliza los siguientes accesos preconfigurados:

# Perfil: Administrador (Gestión Total)
Correo electrónico: camiloadmin@correo.com
Contraseña: cristian12354

Permisos: Acceso al catálogo para añadir/editar/eliminar productos y al formulario de creación de nuevos roles de usuario.

# Perfil: Cliente (Usuario Estándar)
Correo electrónico: evelinadmin@correo.com
Contraseña: hola123

Permisos: Navegación por el catálogo de productos, uso del carrito de compras, modificación de cantidades y confirmación de pedidos.

🔗 Enlace a la API Utilizada (la cree yo )
La aplicación consume de forma local (o mediante despliegue) los servicios de la siguiente API:

URL Base de la API Local: http://localhost:3001/api

Endpoints principales consumidos:

POST /api/auth/register - Registro de Clientes estándares.

POST /api/auth/register-admin - Registro de nuevos Administradores (requiere token de administrador).

GET/POST/PUT/DELETE /api/products - Operaciones del catálogo e inventario.

POST /api/orders - Procesamiento y creación de pedidos desde el carrito de compras.

