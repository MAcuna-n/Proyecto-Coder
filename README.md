# Gestor de Servicios

Aplicación Node.js y Express con un `ServiceManager` para consultar y administrar servicios almacenados en `src/data/services.json`.

## Requisitos

- Node.js 20 o posterior
- npm

## Instalación

```bash
npm install
cp .env.example .env
```

Completa las variables de entorno en `.env` y ejecuta la aplicación:

```bash
npm start
```

Para desarrollo con reinicio al cambiar archivos:

```bash
npm run dev
```

## Variables de entorno

Ambas variables son obligatorias y la aplicación aborta el inicio con un mensaje claro si falta alguna.

| Variable | Descripción | Ejemplo |
| --- | --- | --- |
| `PORT` | Puerto HTTP en el que escucha Express | `3000` |
| `NODE_ENV` | Entorno de ejecución | `development` |

## API HTTP de servicios

Las rutas de servicios se registran bajo `/api/services` y aceptan JSON en los cuerpos de las solicitudes.

### Verificar el servidor

```bash
curl http://localhost:3000/
```

Respuesta esperada:

```json
{
  "message": "API de servicios funcionando correctamente"
}
```

### Obtener todos los servicios

```bash
curl http://localhost:3000/api/services
```

Permite filtrar por categoría y disponibilidad:

```bash
curl "http://localhost:3000/api/services?category=Category%201"
curl "http://localhost:3000/api/services?available=true"
curl "http://localhost:3000/api/services?category=Category%201&available=true"
```

Responde con `200 OK` y un arreglo de servicios.

### Obtener un servicio por ID

```bash
curl http://localhost:3000/api/services/1
```

Responde con `200 OK` si existe. Si no existe, responde `404 Not Found`:

```json
{
  "status": "error",
  "message": "Servicio no encontrado"
}
```

### Crear un servicio

```bash
curl -X POST http://localhost:3000/api/services \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Consulta",
    "description": "Consulta inicial",
    "duration": 45,
    "price": 2500,
    "category": "Salud",
    "available": true
  }'
```

Para crear un servicio deben enviarse `name`, `category` y un `price` válido. La respuesta exitosa usa `201 Created`.

Si faltan datos o el precio no es válido, responde `400 Bad Request`:

```json
{
  "status": "error",
  "message": "Debe enviar nombre, categoría y un precio válido"
}
```

### Actualizar un servicio

```bash
curl -X PUT http://localhost:3000/api/services/1 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Corte premium",
    "category": "Category 1",
    "price": 1500,
    "available": true
  }'
```

La actualización requiere `name`, `category`, `price` y `available`. Responde `200 OK` si existe el servicio o `404 Not Found` si no existe.

Los datos de respuesta de error pueden indicar campos editables inválidos:

```json
{
  "status": "error",
  "message": "Debe enviar todos los campos editables con valores válidos"
}
```

### Eliminar un servicio

```bash
curl -X DELETE http://localhost:3000/api/services/1
```

Si se elimina correctamente, responde `200 OK`:

```json
{
  "status": "success",
  "message": "Servicio eliminado correctamente"
}
```

Si el ID no existe, responde `404 Not Found` con el mensaje `Servicio no encontrado`.

## Recurso `services`

Los datos iniciales están en `src/data/services.json`. Cada servicio tiene este esquema:

```json
{
	"id": 1,
	"name": "Corte de pelo",
	"description": "Corte de pelo estilo moderno",
	"duration": 30,
	"price": 1000,
	"category": "Category 1",
	"available": true
}
```

`id` es generado por el manager al crear un servicio. `name`, `description` y `category` deben ser textos no vacíos; `duration` debe ser un número mayor que cero; `price`, un número igual o mayor que cero; y `available`, un booleano.

## Uso de `ServiceManager`

El manager está en `src/managers/ServiceManager.js`. Sin argumentos, inicia con los servicios del archivo JSON; también acepta un arreglo para trabajar con otra colección.

```js
import ServiceManager from "./src/managers/ServiceManager.js";

const manager = new ServiceManager();

manager.getServices();
// Devuelve todos los servicios.

manager.getServiceById(1);
// Devuelve el servicio con id 1 o null si no existe.

const created = manager.addService({
	name: "Consulta",
	description: "Consulta inicial",
	duration: 45,
	price: 2500,
	category: "Salud",
	available: true
});
// Devuelve el servicio creado con un id generado internamente.

const updated = manager.updateService(created.id, {
	price: 3000,
	id: 999
});
// Devuelve el servicio actualizado; el id original permanece protegido.
// Devuelve null si el servicio no existe.

const deleted = manager.deleteService(created.id);
// Devuelve el servicio eliminado o null si no existe.
```

`addService` lanza un `TypeError` si faltan campos requeridos o sus valores no son válidos. El manager administra los datos en memoria; los cambios no se escriben de vuelta en el archivo JSON.
