# Guía de Arquitectura - Módulo Carreras

## Visión General

El módulo de "Gestión de Carreras" está implementado siguiendo los principios de **Screaming Architecture** y **Arquitectura Hexagonal** adaptados para frontend. Esto significa que la estructura del código refleja el dominio del negocio y las capas están claramente separadas.

## Estructura de Directorios

```
src/features/admin/carreras/
├── dto/                          # Data Transfer Objects y validación
│   ├── carrera.dto.ts           # Tipos TypeScript para Carrera
│   ├── carrera.schema.ts        # Esquema Zod para validación de Carrera
│   ├── planEstudio.dto.ts       # Tipos TypeScript para Plan de Estudio
│   ├── planEstudio.schema.ts    # Esquema Zod para validación de Plan de Estudio
│   ├── unidadCurricular.dto.ts  # Tipos TypeScript para Unidad Curricular
│   └── unidadCurricular.schema.ts # Esquema Zod para validación de Unidad Curricular
├── repository/                   # Capa de acceso a datos (Infrastructure)
│   ├── carrera.repository.ts    # Operaciones HTTP para Carrera
│   ├── planEstudio.repository.ts # Operaciones HTTP para Plan de Estudio
│   └── unidadCurricular.repository.ts # Operaciones HTTP para Unidad Curricular
├── service/                      # Capa de lógica de negocio (Application)
│   ├── carrera.service.ts       # Lógica de negocio para Carrera
│   ├── planEstudio.service.ts    # Lógica de negocio para Plan de Estudio
│   └── unidadCurricular.service.ts # Lógica de negocio para Unidad Curricular
├── hooks/                        # Capa de orquestación de estado (Interface Adapters)
│   ├── useCarreras.ts           # Hook personalizado para Carrera
│   ├── usePlanesEstudio.ts      # Hook personalizado para Plan de Estudio
│   └── useUnidadesCurriculares.ts # Hook personalizado para Unidad Curricular
├── components/                   # Componentes UI desacoplados (Interface Adapters)
│   ├── CarrerasTable.tsx        # Tabla de carreras usando TablaAvanzada
│   ├── DatosGeneralesTab.tsx    # Pestaña de datos generales
│   ├── PlanEstudioTab.tsx       # Pestaña de plan de estudio (malla)
│   ├── PrevisualizacionTab.tsx  # Pestaña de previsualización
│   └── AdminModalAgregarUC.tsx  # Modal para agregar unidad curricular
├── screen/                       # Pantallas principales (Interface Adapters)
│   ├── GestionCarrerasScreen.tsx # Screen de gestión de carreras (orquestador)
│   └── LandingCarrerasScreen.tsx # Screen público de landing de carreras
├── index.ts                      # Barril de exportaciones
└── GUIA_ARQUITECTURA_CARRERAS.md # Este documento
```

## Responsabilidades de Cada Capa

### 1. DTO Layer (`dto/`)

**Responsabilidad:** Definir los tipos de datos y esquemas de validación.

**Archivos:**
- `*.dto.ts`: Define los tipos TypeScript que representan las entidades del dominio y sus operaciones (Response, CreateDto, UpdateDto, ListResponse).
- `*.schema.ts`: Define los esquemas Zod para validación de formularios.

**Reglas:**
- Solo contiene definiciones de tipos, no lógica.
- Los DTOs deben mapearse 1:1 con los contratos del backend.
- Los schemas Zod deben coincidir con los DTOs pero con reglas de validación adicionales.

**Ejemplo:**
```typescript
// carrera.dto.ts
export interface CarreraResponse {
  id: number;
  codigo: string;
  nombre: string;
  tipo: CarreraTipo;
  activo: boolean;
  // ...
}

// carrera.schema.ts
export const carreraSchema = z.object({
  codigo: z.string().min(1, "Código requerido"),
  nombre: z.string().min(1, "Nombre requerido"),
  tipo: z.enum(["permanente", "a_termino"]),
  activo: z.boolean().default(true),
  // ...
});
```

### 2. Repository Layer (`repository/`)

**Responsabilidad:** Manejar la comunicación HTTP con el backend (Infrastructure).

**Archivos:**
- `*.repository.ts`: Contiene las funciones que realizan llamadas HTTP usando `axiosClient`.

**Reglas:**
- Solo maneja comunicación HTTP, no lógica de negocio.
- Usa `axiosClient` para las peticiones.
- Usa `handleApiError` para manejo estandarizado de errores.
- Retorna `ApiResponse<T>` con estructura `{ data, error, status }`.
- No debe importar ni usar hooks de React.

**Ejemplo:**
```typescript
export const carreraRepository = {
  async getAll(page: number = 1, limit: number = 10): Promise<ApiResponse<CarrerasListResponse>> {
    try {
      const response = await axiosClient.get<CarrerasListResponse>("/carreras", { params: { page, limit } });
      return { data: response.data, error: null, status: response.status };
    } catch (error) {
      return handleApiError<CarrerasListResponse>(error);
    }
  },
  // ... otros métodos CRUD
};
```

### 3. Service Layer (`service/`)

**Responsabilidad:** Orquestar llamadas al repository y aplicar lógica de negocio (Application).

**Archivos:**
- `*.service.ts`: Contiene la lógica de negocio que orquesta las operaciones del repository.

**Reglas:**
- Orquesta llamadas al repository.
- Aplica lógica de negocio (transformaciones, validaciones adicionales).
- Maneja errores y lanza excepciones cuando es necesario.
- No debe importar ni usar hooks de React.
- Retorna datos limpios para consumo del UI.

**Ejemplo:**
```typescript
export const carreraService = {
  async fetchCarreras(page: number = 1, limit: number = 10): Promise<CarrerasListResponse> {
    const { data, error } = await carreraRepository.getAll(page, limit);
    if (error) throw new Error(error);
    return data!;
  },
  // ... otros métodos de negocio
};
```

### 4. Hooks Layer (`hooks/`)

**Responsabilidad:** Orquestar estado y lifecycle de React (Interface Adapters).

**Archivos:**
- `use*.ts`: Custom hooks que manejan el estado, loading, error y callbacks.

**Reglas:**
- Usa hooks de React (`useState`, `useEffect`, `useCallback`).
- Llama a los services para operaciones de negocio.
- Maneja estado local (loading, error, data).
- Expone callbacks para operaciones CRUD.
- No debe contener lógica de UI, solo orquestación de estado.

**Ejemplo:**
```typescript
export const useCarreras = () => {
  const [carreras, setCarreras] = useState<CarreraResponse[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCarreras = useCallback(async (page: number = 1, limit: number = 10) => {
    setLoading(true);
    try {
      const response = await carreraService.fetchCarreras(page, limit);
      setCarreras(response.data);
    } catch (err) {
      setError("Error al cargar carreras");
    } finally {
      setLoading(false);
    }
  }, []);

  return { carreras, loading, error, loadCarreras };
};
```

### 5. Components Layer (`components/`)

**Responsabilidad:** Componentes UI desacoplados y reutilizables (Interface Adapters).

**Archivos:**
- `*.tsx`: Componentes React que renderizan la interfaz.

**Reglas:**
- Usan componentes del sistema (`@/common/components/sistema`).
- No deben importar directamente de repository o service.
- Deben recibir datos y callbacks via props.
- Usan Tailwind CSS para estilos (no CSS inline fuera del theme).
- Son agnósticos a la lógica de negocio.

**Ejemplo:**
```typescript
export const CarrerasTable = ({ carreras, loading, onDelete, pagination, onPageChange }: CarrerasTableProps) => {
  const columnas = [
    { id: "codigo", label: "Código" },
    { id: "nombre", label: "Nombre" },
    // ...
  ];

  return <TablaAvanzada columnas={columnas} filas={carreras} />;
};
```

### 6. Screen Layer (`screen/`)

**Responsabilidad:** Orquestadores principales que combinan componentes y hooks (Interface Adapters).

**Archivos:**
- `*Screen.tsx`: Pantallas que orquestan el flujo completo.

**Reglas:**
- Usan custom hooks para obtener estado y callbacks.
- Componen múltiples componentes UI.
- Manejan el flujo de navegación y modales.
- No deben contener lógica de negocio directa (delegar a hooks).

**Ejemplo:**
```typescript
export const GestionCarrerasScreen = ({ carrera, idPlanEstudio }: Props) => {
  const { unidadesCurriculares, loading, loadUnidadesCurriculares, createUnidadCurricular } = useUnidadesCurriculares();

  const handleAddUnidadCurricular = async (data: UnidadCurricularFormData) => {
    await createUnidadCurricular(data);
    await loadUnidadesCurriculares(1, 10, { idPlanEstudio });
  };

  return (
    <div>
      <TabsSistema tabs={tabs} />
      <AdminModalAgregarUC onSubmit={handleAddUnidadCurricular} />
    </div>
  );
};
```

## Flujo de Datos

```
UI Component → Custom Hook → Service → Repository → Backend API
     ↓              ↓            ↓           ↓
   Props        State        Logic      HTTP Call
```

1. **UI Component** recibe datos y callbacks via props.
2. **Custom Hook** orquesta el estado y llama al service.
3. **Service** aplica lógica de negocio y llama al repository.
4. **Repository** realiza la llamada HTTP al backend.
5. **Backend API** retorna los datos.
6. El flujo se invierte: Repository → Service → Hook → Component.

## Reglas de Importación

- **Imports relativos:** Siempre usar rutas relativas exactas (`../`, `../../`, etc.).
- **Imports absolutos:** Solo usar `@/` para imports del core (`@/common/components/sistema`, `@/core/api/axios.client`).
- **Imports cruzados:** No importar entre capas que no sean adyacentes (ej: Component no debe importar de Repository).

## Validación

- **Zod** se usa para validación de formularios en la capa DTO.
- **react-hook-form** se usa en componentes que necesitan manejo de formularios.
- Los schemas Zod se pasan a `zodResolver` de react-hook-form.

## Estilos

- **Tailwind CSS** para todos los estilos.
- **Theme tokens** del sistema (`@/common/components/sistema/theme`) para colores consistentes.
- **No CSS inline** fuera de los tokens del theme.
- **Componentes del sistema** (`@/common/components/sistema`) para UI consistente.

## Rutas

- **Ruta pública:** `/carreras` → `LandingCarrerasScreen` (listado público de carreras).
- **Ruta admin:** `/admin/carreras` → `GestionCarrerasScreen` (gestión completa de carreras).

## Contratos del Backend

### Carreras
- `GET /api/v1/carreras` - Listar carreras (paginado)
- `GET /api/v1/carreras/:id` - Obtener carrera por ID
- `POST /api/v1/carreras` - Crear carrera
- `PUT /api/v1/carreras/:id` - Actualizar carrera
- `DELETE /api/v1/carreras/:id` - Eliminar carrera

### Planes de Estudio
- `GET /api/v1/planes-estudios` - Listar planes de estudio (paginado)
- `GET /api/v1/planes-estudios/:id` - Obtener plan por ID
- `POST /api/v1/planes-estudios` - Crear plan de estudio
- `PUT /api/v1/planes-estudios/:id` - Actualizar plan de estudio
- `DELETE /api/v1/planes-estudios/:id` - Eliminar plan de estudio

### Unidades Curriculares
- `GET /api/v1/unidades-curriculares` - Listar unidades curriculares (paginado)
- `GET /api/v1/unidades-curriculares/:id` - Obtener unidad por ID
- `POST /api/v1/unidades-curriculares` - Crear unidad curricular
- `PUT /api/v1/unidades-curriculares/:id` - Actualizar unidad curricular
- `DELETE /api/v1/unidades-curriculares/:id` - Eliminar unidad curricular

## TypeScript

- **Strict typing:** No usar `any` en ningún caso.
- **Type inference:** Dejar que TypeScript infiera tipos cuando sea posible.
- **Type exports:** Exportar tipos desde DTOs para uso en otras capas.

## Testing (Futuro)

- Unit tests para repository layer (mock axiosClient).
- Unit tests para service layer (mock repository).
- Integration tests para hooks (mock service).
- Component tests para UI components.

## Conclusión

Esta arquitectura permite:
- **Separación de responsabilidades:** Cada capa tiene una responsabilidad clara.
- **Testabilidad:** Cada capa puede testearse independientemente.
- **Mantenibilidad:** Cambios en una capa no afectan a las demás.
- **Escalabilidad:** Fácil agregar nuevas entidades siguiendo el mismo patrón.
- **Consistencia:** Todos los módulos siguen la misma estructura.
