# Sistema de Gestión de Productos Financieros

Aplicación web desarrollada con **Angular 17 + TypeScript** para la administración de productos bancarios, con funcionalidades completas de CRUD (Create, Read, Update, Delete).

## ✅ Checklist de Requisitos Mandatorios

### Funcionalidades Core
- [x] **CRUD Completo de Productos**: Crear, Leer, Actualizar y Eliminar productos financieros
- [x] **Listado de Productos**: Tabla con todos los productos desde la API
- [x] **Búsqueda/Filtrado**: Filtrado en tiempo real por nombre o ID de producto
- [x] **Paginación**: Opciones de 5, 10 y 20 productos por página
- [x] **Formulario de Creación**: Formulario reactivo con todos los campos requeridos
- [x] **Formulario de Edición**: Modificación de productos existentes con datos pre-cargados
- [x] **Eliminación con Confirmación**: Modal de confirmación antes de eliminar

### Validaciones del Formulario
- [x] **ID del Producto**: Requerido, 3-10 caracteres, debe ser único (verificado con API)
- [x] **Nombre**: Requerido, 5-100 caracteres
- [x] **Descripción**: Requerida, 10-200 caracteres
- [x] **Logo**: Requerido, debe ser URL válida
- [x] **Fecha de Liberación**: Requerida, debe ser igual o posterior a la fecha actual
- [x] **Fecha de Revisión**: Calculada automáticamente (fecha de liberación + 1 año exacto)
- [x] **Validación en Tiempo Real**: Mensajes de error específicos por campo
- [x] **Prevención de Envío**: Formulario bloqueado si hay errores de validación

### Integración con Backend
- [x] **Consumo de API REST**: Integración completa con endpoints `/bp/products`
- [x] **GET /bp/products**: Obtener listado de productos
- [x] **GET /bp/products/:id**: Obtener producto específico
- [x] **POST /bp/products**: Crear nuevo producto
- [x] **PUT /bp/products/:id**: Actualizar producto existente
- [x] **DELETE /bp/products/:id**: Eliminar producto
- [x] **GET /bp/products/verification/:id**: Verificar ID único
- [x] **Manejo de Errores HTTP**: Gestión centralizada de errores de red y respuestas del servidor

### UI/UX y Diseño
- [x] **Diseño Responsive**: 3 breakpoints — desktop (>1024px), tablet (577-1024px), mobile (≤576px)
- [x] **Estados de Carga**: Spinner visual durante operaciones asíncronas (interceptor automático)
- [x] **Notificaciones Toast**: Feedback de éxito, error, advertencia e información
- [x] **Confirmaciones**: Modal de confirmación reutilizable para acciones destructivas
- [x] **Navegación**: Sistema de rutas con Angular Router y lazy loading
- [x] **Diseño Consistente**: Variables SCSS y sistema de diseño estandarizado

### Calidad de Código
- [x] **TypeScript Strict**: Tipado estático completo con `strict: true`
- [x] **Tests Unitarios**: 59 tests implementados (100% passing)
- [x] **Cobertura de Tests**: ~77% líneas (supera el mínimo requerido de 70%)
- [x] **Arquitectura Limpia**: Feature-based architecture (`core/`, `features/`, `shared/`, `layouts/`)
- [x] **Standalone Components**: Angular 17 sin NgModules
- [x] **Signals**: Estado reactivo con Angular Signals (Loading, Toast, ConfirmDialog)
- [x] **Lazy Loading**: Carga diferida en todas las rutas de features
- [x] **Functional Interceptors**: `apiInterceptor` + `loadingInterceptor`

### Herramientas y Configuración
- [x] **Angular 17.3**: Framework con standalone components y signals
- [x] **Jest 30**: Framework de testing unitario
- [x] **jest-preset-angular**: Preset oficial para Angular
- [x] **RxJS 7.8**: Programación reactiva para HTTP y streams
- [x] **SCSS**: Estilos con variables y mixins (sin frameworks CSS externos)
- [x] **Variables de Entorno**: Configuración de URL del backend

## 🚀 Características

- **Lista de Productos**: Visualización en tabla con paginación (5, 10, 20 items)
- **Búsqueda**: Filtrado en tiempo real por nombre o ID
- **Crear Producto**: Formulario reactivo con validaciones completas
- **Editar Producto**: Carga automática de datos y confirmación antes de guardar
- **Eliminar Producto**: Modal de confirmación antes de ejecutar
- **Validaciones**:
  - ID único (3-10 caracteres, verificado contra API)
  - Nombre (5-100 caracteres)
  - Descripción (10-200 caracteres)
  - Fecha de liberación ≥ fecha actual
  - Fecha de revisión automática (+1 año)
- **Toast Notifications**: Feedback visual para operaciones (success, error, warning, info)
- **Loading States**: Spinner global activado automáticamente por interceptor HTTP
- **Responsive Design**: Vista desktop (tabla completa), tablet (tabla sin descripción), mobile (cards)

## 🛠️ Tecnologías

| Tecnología | Versión | Uso |
|-----------|---------|-----|
| **Angular** | 17.3 | Framework SPA con standalone components |
| **TypeScript** | 5.4 | Tipado estático (`strict: true`) |
| **RxJS** | 7.8 | Streams reactivos y operaciones HTTP |
| **Angular Router** | 17.3 | Enrutamiento con lazy loading y preload strategy |
| **Angular Forms** | 17.3 | Reactive Forms con validaciones |
| **Jest** | 30.2 | Framework de testing unitario |
| **jest-preset-angular** | 16.0 | Preset oficial de Angular para Jest |
| **SCSS** | — | Estilos con variables y breakpoints |

## 📋 Prerrequisitos

- Node.js >= 18.x
- npm >= 9.x
- Backend API corriendo en `http://localhost:3002`

## ⚙️ Instalación

```bash
# Clonar el repositorio
git clone <repository-url>
cd prueba-angular

# Instalar dependencias
npm install
```

## 🚀 Ejecución

### Desarrollo
```bash
npm start
```
La aplicación estará disponible en `http://localhost:4200`

### Build para producción
```bash
npm run build
```
Los archivos compilados estarán en la carpeta `dist/`

### Build en modo watch
```bash
npm run watch
```

## 🧪 Testing

### Ejecutar todos los tests
```bash
npm test
```

### Tests en modo watch (re-ejecuta al guardar)
```bash
npm run test:watch
```

### Tests con cobertura
```bash
npm run test:coverage
```

### Tests para CI/CD
```bash
npm run test:ci
```

**Cobertura actual: ~77%** ✅ (supera el requisito del 70%)

**Detalles de cobertura:**
| Métrica | Valor | Umbral |
|---------|-------|--------|
| **Statements** | 76.2% | 70% |
| **Branches** | 58.2% | 50% |
| **Functions** | 73.7% | 70% |
| **Lines** | 77.3% | 70% |

## 📁 Estructura del Proyecto

```
src/app/
├── app.component.ts              # Componente raíz (Loader, Toast, ConfirmDialog, Layout)
├── app.config.ts                 # Configuración: Router, HttpClient, Interceptors
├── app.routes.ts                 # Rutas principales (lazy loading)
│
├── core/                         # Servicios y lógica compartida del núcleo
│   ├── components/
│   │   └── destroyable.component.ts     # Base class con auto-cleanup de subscripciones
│   ├── interceptors/
│   │   ├── api.interceptor.ts           # Agrega header authorId a requests
│   │   └── loading.interceptor.ts       # Auto show/hide loading en HTTP calls
│   ├── models/
│   │   ├── product.model.ts             # Product, ProductFormData, ProductError
│   │   ├── toast.model.ts              # Toast, ToastOptions, ToastType
│   │   └── ui.model.ts                 # PaginationOptions, PAGE_SIZE_OPTIONS
│   ├── services/
│   │   ├── confirm-dialog.service.ts    # Diálogos de confirmación (signal-based)
│   │   ├── error-handler.service.ts     # Manejo centralizado de errores HTTP
│   │   ├── loading.service.ts           # Estado de carga global (signal-based)
│   │   └── toast.service.ts             # Notificaciones toast (signal-based)
│   └── strategies/
│       └── preload-strategy.ts          # CustomPreloadStrategy para lazy loading
│
├── features/                     # Módulos de funcionalidad (feature-based)
│   └── products/
│       ├── products.routes.ts           # Rutas del feature Products
│       ├── components/
│       │   ├── delete-modal/            # Modal de confirmación de eliminación
│       │   └── product-table/           # Tabla de productos con paginación
│       ├── pages/
│       │   ├── product-form/            # Formulario crear/editar producto
│       │   └── products-list/           # Listado de productos con búsqueda
│       └── services/
│           └── product.service.ts       # Servicio HTTP para productos
│
├── layouts/                      # Layouts de página
│   └── main-layout.component.ts         # Header + <router-outlet>
│
├── pages/                        # Páginas independientes
│   └── home/
│       └── home.component.ts            # Página de inicio
│
└── shared/                       # Componentes compartidos reutilizables
    └── components/
        ├── confirm-dialog/              # Modal de confirmación genérico
        ├── header/                      # Header sticky con logo BANCO
        ├── loader/                      # Spinner de carga global
        └── toast/                       # Sistema de notificaciones toast
```

## 🎨 Sistema de Diseño

### Colores
| Color | Valor | Uso |
|-------|-------|-----|
| Primary | `#ffffff` | Fondo header |
| Text Primary | `#1b3262` | Texto principal header |
| Button Yellow | `#f5dd71` | Botones primarios |
| Background | `#f4f7f8` | Fondo general |
| Button Reset | `#ebecf2` | Botones secundarios |
| Success | `#28a745` | Toast/estados éxito |
| Error | `#c33` | Toast/estados error |
| Warning | `#ffc107` | Toast/estados advertencia |
| Info | `#17a2b8` | Toast/estados información |

### Border Radius
- **Small**: `2px` (botones, inputs)
- **Large**: `10px` (modales, tarjetas)

### Tipografía
- **Font Family**: `-apple-system, BlinkMacSystemFont, ...sans-serif`
- **Tamaños**: 12px (xs), 14px (sm), 16px (base), 18px (lg), 20px (xl), 24px (xxl)

## 🔌 API Backend

La aplicación consume los siguientes endpoints del backend local:

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/bp/products` | Listar todos los productos |
| `GET` | `/bp/products/:id` | Obtener producto por ID |
| `POST` | `/bp/products` | Crear nuevo producto |
| `PUT` | `/bp/products/:id` | Actualizar producto existente |
| `DELETE` | `/bp/products/:id` | Eliminar producto |
| `GET` | `/bp/products/verification/:id` | Verificar si un ID ya existe |

**Base URL**: `http://localhost:3002`
**Header automático**: `authorId: '1'` (inyectado por `apiInterceptor`)

## 📝 Scripts Disponibles

| Script | Comando | Descripción |
|--------|---------|-------------|
| `npm start` | `ng serve` | Inicia servidor de desarrollo en puerto 4200 |
| `npm run build` | `ng build` | Compila para producción |
| `npm run watch` | `ng build --watch` | Build en modo watch |
| `npm test` | `jest` | Ejecuta todos los tests |
| `npm run test:watch` | `jest --watch` | Tests en modo watch |
| `npm run test:coverage` | `jest --coverage` | Tests + reporte de cobertura |
| `npm run test:ci` | `jest --coverage --ci` | Tests para CI/CD pipeline |

## 🌐 Navegación

| Ruta | Componente | Descripción |
|------|-----------|-------------|
| `/products` | `ProductsListComponent` | Lista de productos |
| `/products/new` | `ProductFormComponent` | Crear nuevo producto |
| `/products/edit/:id` | `ProductFormComponent` | Editar producto existente |

> Todas las rutas usan **lazy loading** con `loadComponent()`. La ruta raíz (`/`) y rutas no encontradas (`**`) redirigen a `/products`.

## 📱 Responsive Breakpoints

| Viewport | Rango | Comportamiento |
|----------|-------|----------------|
| **Desktop** | > 1024px | Tabla completa con todas las columnas |
| **Tablet** | 577px - 1024px | Tabla sin columna Descripción, padding reducido |
| **Mobile** | ≤ 576px | Layout de cards (sin tabla) |

## 🧪 Tests Unitarios Implementados

El proyecto cuenta con **59 tests unitarios** (100% passing) organizados por capa siguiendo la arquitectura del proyecto. Se utiliza **Jest 30** con **jest-preset-angular** para garantizar la calidad del código.

### 🏗️ App Component (2 tests)

- ✅ Crea el componente raíz correctamente
- ✅ Tiene el título correcto configurado

### ⚙️ Services Layer (20 tests)

**`loading.service.spec.ts`** (5 tests) — Estado de carga global con Signals
- ✅ Inicializa con `isLoading = false`
- ✅ Activa loading con `show()`
- ✅ Maneja llamadas concurrentes show/hide correctamente
- ✅ No baja el contador por debajo de 0
- ✅ Resetea todo el estado con `reset()`

**`toast.service.spec.ts`** (7 tests) — Notificaciones toast con Signals
- ✅ Inicializa sin toasts activos
- ✅ Agrega toast de tipo success
- ✅ Agrega toasts de tipo error, warning e info
- ✅ Remueve toast específico por ID
- ✅ Limpia todos los toasts
- ✅ Auto-remueve toast después de la duración configurada
- ✅ Genera IDs únicos para cada toast

**`product.service.spec.ts`** (8 tests) — Comunicación HTTP con la API
- ✅ Obtiene productos (respuesta array)
- ✅ Obtiene productos (respuesta envuelta en `data`)
- ✅ Obtiene producto por ID
- ✅ Crea un producto nuevo
- ✅ Actualiza un producto existente
- ✅ Elimina un producto
- ✅ Verifica si un ID de producto existe
- ✅ Retorna `false` cuando la verificación falla

### 🧩 Components Layer (10 tests)

**`product-table.component.spec.ts`** (10 tests) — Tabla de productos con paginación
- ✅ Crea el componente
- ✅ Renderiza las filas de productos
- ✅ Toggle del menú de acciones
- ✅ Emite evento de edición
- ✅ Emite evento de eliminación
- ✅ Calcula el total de páginas
- ✅ Emite cambio de página
- ✅ Emite cambio de items por página y resetea página
- ✅ Formatea fechas correctamente
- ✅ Gestiona errores de carga de imágenes

### 📄 Pages Layer (27 tests)

**`products-list.component.spec.ts`** (10 tests) — Listado con búsqueda y paginación
- ✅ Crea el componente
- ✅ Carga productos al inicializar
- ✅ Filtra productos por término de búsqueda
- ✅ Resetea a página 1 al buscar
- ✅ Pagina los productos correctamente
- ✅ Navega al editar un producto
- ✅ Abre modal de eliminación
- ✅ Elimina producto y refresca la lista
- ✅ Maneja errores de eliminación
- ✅ Maneja errores de carga

**`product-form.component.spec.ts`** (17 tests) — Formulario crear/editar con validaciones
- ✅ Crea el componente
- ✅ Inicializa formulario con valores vacíos
- ✅ Está en modo creación por defecto
- ✅ Tiene validadores required en todos los campos
- ✅ Valida longitud del ID (mínimo 3, máximo 10)
- ✅ Calcula automáticamente la fecha de revisión (+1 año)
- ✅ Valida que la fecha de liberación no sea en el pasado
- ✅ Permite la fecha de hoy como fecha de liberación
- ✅ Crea producto con datos válidos
- ✅ No envía formulario inválido
- ✅ Maneja error de creación
- ✅ Resetea el formulario
- **Modo Edición:**
  - ✅ Carga producto existente en modo edición
  - ✅ Deshabilita el campo ID en edición
  - ✅ Maneja error al cargar producto
  - ✅ Actualiza producto con confirmación
  - ✅ Maneja error de actualización

### 📊 Patrones de Testing Aplicados

- **AAA Pattern** (Arrange-Act-Assert): Estructura clara en todos los tests
- **Test Isolation**: Cada test es independiente usando `beforeEach` para limpiar mocks
- **Mocking con Jest**: `jest.fn()`, `jest.spyOn()`, `mockReturnValue`, `mockResolvedValue`
- **Angular TestBed**: Configuración de módulos de testing con providers mockeados
- **fakeAsync/tick**: Para tests con operaciones asíncronas de RxJS
- **async/await**: Para tests con Promises (confirmAndUpdate)
- **Single Responsibility**: Cada test valida un único comportamiento específico

## 🏛️ Patrones Arquitectónicos

- **Standalone Components**: Angular 17 sin NgModules, cada componente es auto-contenido
- **Feature-Based Architecture**: Organización por funcionalidad (`core/`, `features/`, `shared/`)
- **Signals**: Estado reactivo con Angular Signals para servicios globales
- **Functional Interceptors**: `HttpInterceptorFn` para headers y loading automático
- **Lazy Loading**: Todas las rutas de features cargan componentes bajo demanda
- **Custom Preload Strategy**: Precarga selectiva de rutas marcadas con `data: { preload: true }`
- **DestroyableComponent**: Clase base con auto-cleanup de subscripciones RxJS
- **Reactive Forms**: Formularios reactivos con validaciones síncronas y asíncronas

## 📄 Licencia

Este proyecto es privado y de uso interno.
