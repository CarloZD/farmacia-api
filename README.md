# Farmacia API REST

API REST para gestionar medicamentos, compras, ventas, laboratorios y usuarios con roles.

## Tecnologías usadas

- Node.js
- Express
- MySQL
- Sequelize
- JWT
- bcryptjs
- dotenv
- CORS

## Roles del sistema

- ADMIN: acceso total
- VENDEDOR: acceso a ventas y listado de medicamentos
- ALMACEN: acceso a compras y gestión de stock

## Instalación

```bash
npm install
```

## Base de datos

Crea una base de datos en MySQL:

```sql
CREATE DATABASE farmacia_db;
```

También puedes usar el script:

```bash
database/farmacia_db.sql
```

## Configuración

Edita el archivo `.env`:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=farmacia_db
DB_DIALECT=mysql
JWT_SECRET=clave_secreta_farmacia
```

## Ejecutar proyecto

```bash
npm run dev
```

La API se ejecutará en:

```txt
http://localhost:3000
```

## Rutas principales

### Auth

```txt
POST /api/auth/register
POST /api/auth/login
```

### Medicamentos

```txt
POST /api/medicamentos
GET /api/medicamentos
GET /api/medicamentos/:id
PUT /api/medicamentos/:id
DELETE /api/medicamentos/:id
```

### Compras

```txt
POST /api/compras
GET /api/compras
```

### Ventas

```txt
POST /api/ventas
GET /api/ventas
```

## Flujo recomendado de prueba

1. Registrar usuario ADMIN.
2. Iniciar sesión.
3. Copiar el token JWT.
4. En Postman, agregar el token en Authorization como Bearer Token.
5. Crear tipo de medicamento, especialidad y laboratorio.
6. Crear medicamento.
7. Registrar compra y verificar que aumenta el stock.
8. Registrar venta y verificar que disminuye el stock.
9. Intentar vender más stock del disponible para validar el error.

## Ejemplo de login

```json
{
  "email": "admin@gmail.com",
  "password": "123456"
}
```

## Ejemplo de header protegido

```txt
Authorization: Bearer TU_TOKEN
```
