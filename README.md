# 🍽️ Carta Restaurante

**Carta Restaurante** es una aplicación web completa para la gestión digital de un restaurante.  
Permite al administrador controlar productos, categorías, pedidos, mesas y pagos, mientras que los clientes pueden consultar la carta y realizar pedidos desde una interfaz moderna.

Este proyecto está desarrollado con un **backend en Django REST Framework** y un **frontend en React**, conectados mediante una API REST segura con JWT.

---

## 📁 Estructura del proyecto

```
carta-restaurante/
│
├── backend-django/        # Backend con Django + DRF
│   ├── icard/             # App principal con modelos y vistas
│   ├── users/             # Gestión de usuarios (login, registro, JWT)
│   ├── products/          # Productos del menú
│   ├── categories/        # Categorías de productos
│   ├── tables/            # Gestión de mesas
│   ├── orders/            # Pedidos
│   ├── payments/          # Pagos y estados
│   └── manage.py
│
├── frontend-react/        # Frontend en React
│   ├── src/
│   │   ├── api/           # Llamadas a la API REST
│   │   ├── components/    # Componentes UI
│   │   ├── context/       # Contexto global (auth, datos)
│   │   ├── pages/         # Páginas principales (Admin, Cliente)
│   │   └── utils/         # Configuración general
│   └── package.json
│
├── README.md
└── .gitignore
```

---

## 🚀 Tecnologías principales

### Backend

- **Django 5+**
- **Django REST Framework**
- **SimpleJWT** para autenticación
- **SQLite / PostgreSQL** como base de datos
- **drf-yasg** para documentación Swagger
- **CORS Headers**

### Frontend

- **React 18+**
- **React Router DOM**
- **Context API** para autenticación
- **Formik + Yup** para validación de formularios
- **Moment.js** para formateo de fechas
- **SweetAlert2** y **React Toastify** para alertas

---

## ⚙️ Instalación y configuración

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/Marrcos15/carta-restaurante.git
cd carta-restaurante
```

### 2️⃣ Configurar el backend

```bash
cd backend-django
python -m venv env
source env/bin/activate      # En Windows: env\Scripts\activate
pip install -r requirements.txt
```

#### Aplicar migraciones y ejecutar el servidor

```bash
python manage.py migrate
python manage.py runserver
```

El backend se ejecutará en `http://127.0.0.1:8000`.

---

### 3️⃣ Configurar el frontend

```bash
cd ../frontend-react
npm install
```

#### Ejecutar el entorno de desarrollo

```bash
npm start
```

El frontend estará disponible en `http://localhost:3000`.

---

## 💾 Base de datos

Por defecto, se usa **SQLite** durante el desarrollo.  
Para producción, puedes cambiar a **PostgreSQL** editando `settings.py`:

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'icard_db',
        'USER': 'postgres',
        'PASSWORD': 'password',
        'HOST': 'localhost',
        'PORT': '5432',
    }
}
```

---

## 🔒 Autenticación

El proyecto usa **JSON Web Tokens (JWT)**:

- **Login:** `/api/auth/login/`
- **Refresh:** `/api/auth/refresh/`
- **User info:** `/api/users/me/`

El token se almacena en el frontend (localStorage) y se incluye en cada petición con el header:

```
Authorization: Bearer <token>
```

---

## 🧩 Funcionalidades principales

### 👨‍💼 Panel de administración

- Crear, editar y eliminar productos.
- Agrupar productos por categorías.
- Gestionar pedidos y pagos.
- Visualizar estado de mesas.

### 🍽️ Interfaz del cliente

- Ver la carta del restaurante.
- Consultar categorías y precios.
- Realizar pedidos y seguir su estado.

---

## 🧰 Scripts útiles

### Backend

```bash
python manage.py createsuperuser  # Crear usuario admin
python manage.py collectstatic    # Preparar archivos estáticos
```

### Frontend

```bash
npm run build  # Compilar para producción
npm run lint   # Revisar errores de código
```

---

## 🧑‍💻 Autor

Proyecto desarrollado por **[Marcos](https://github.com/Marrcos15)**  
📧 Contacto: marcos@example.com  
💼 Repositorio: [https://github.com/Marrcos15/carta-restaurante](https://github.com/Marrcos15/carta-restaurante)

---

## 🧾 Licencia

Este proyecto se distribuye bajo la licencia **MIT**, por lo que puedes usarlo y modificarlo libremente siempre que mantengas la atribución correspondiente.
