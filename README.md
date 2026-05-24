# Clean Architecture Demo with Angular

Proyecto de ejemplo para estudiar Clean Architecture aplicada en Angular con standalone components, rutas y SCSS.

## Qué muestra

- Separación por capas en `core`, `shared` y `features`.
- Dos features reales: `products` y `orders`.
- Dominio aislado con entidades, value objects y reglas.
- Casos de uso y servicios de aplicación como punto de orquestación.
- Infraestructura reemplazable mediante datasources, adapters, mappers y repositories.
- UI simple pero cuidada para visualizar el flujo completo.

## Cómo leer la arquitectura

### 1. Domain

Aquí viven las reglas del negocio y no dependen de Angular.

Ejemplos:
- `Product` valida nombre y precio.
- `Order` decide si puede cancelarse usando reglas del dominio.

### 2. Application

Orquesta acciones del sistema en forma de casos de uso.

Ejemplos:
- `GetProductsUseCase`
- `CreateProductUseCase`
- `CancelOrderUseCase`

### 3. Infrastructure

Implementa detalles concretos como fuentes de datos, DTOs y mapeos.

Ejemplos:
- `ProductLocalDatasource`
- `OrderApiRepository`
- `ProductMapper`

### 4. Presentation

Contiene páginas, componentes y facades. Solo dispara intenciones y renderiza estado.

Ejemplos:
- `ProductListPageComponent`
- `OrdersFacade`
- `OrderSummaryComponent`

## Flujo de dependencias

La dirección correcta es esta:

`presentation -> application -> domain`

`infrastructure -> domain`

La infraestructura implementa contratos del dominio. La UI nunca debería depender de DTOs o detalles de red.

## Estructura principal

- `src/app/core`: configuración global, HTTP y manejo de errores.
- `src/app/shared`: componentes reutilizables y utilidades compartidas.
- `src/app/features/products`: feature completa de catálogo.
- `src/app/features/orders`: feature completa de pedidos.

## Ejecutar

```bash
npm install
npm start
```

## Nota

En esta sesión no fue posible ejecutar el terminal del entorno, así que el proyecto quedó preparado pero sin validación real de `npm install` y `ng build`. Si abres una terminal normal en esta carpeta, esos son los primeros dos comandos que conviene correr.
