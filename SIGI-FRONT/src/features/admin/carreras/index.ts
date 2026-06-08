// DTOs
export type {
  CarreraResponse,
  CreateCarreraDto,
  UpdateCarreraDto,
  CarrerasListResponse,
  CarreraTipo,
} from "./dto/carrera.dto";

export type {
  PlanEstudioResponse,
  CreatePlanEstudioDto,
  UpdatePlanEstudioDto,
  PlanesEstudioListResponse,
} from "./dto/planEstudio.dto";

export type {
  UnidadCurricularResponse,
  CreateUnidadCurricularDto,
  UpdateUnidadCurricularDto,
  UnidadesCurricularesListResponse,
} from "./dto/unidadCurricular.dto";

// Schemas
export { carreraSchema, type CarreraFormData } from "./dto/carrera.schema";
export { planEstudioSchema, type PlanEstudioFormData } from "./dto/planEstudio.schema";
export { unidadCurricularSchema, type UnidadCurricularFormData } from "./dto/unidadCurricular.schema";

// Repository
export { carreraRepository } from "./repository/carrera.repository";
export { planEstudioRepository } from "./repository/planEstudio.repository";
export { unidadCurricularRepository } from "./repository/unidadCurricular.repository";

// Service
export { carreraService } from "./service/carrera.service";
export { planEstudioService } from "./service/planEstudio.service";
export { unidadCurricularService } from "./service/unidadCurricular.service";

// Hooks
export { useCarreras } from "./hooks/useCarreras";
export { usePlanesEstudio } from "./hooks/usePlanesEstudio";
export { useUnidadesCurriculares } from "./hooks/useUnidadesCurriculares";

// Screens
export { GestionCarrerasScreen } from "./screen/GestionCarrerasScreen";
export { LandingCarrerasScreen } from "./screen/LandingCarrerasScreen";

// Types from screens
export type { CareerData, Materia, Correlatividad, TarjetaExtra } from "./screen/GestionCarrerasScreen";

// Constants from screens
export { CAREER_DATASETS } from "./screen/GestionCarrerasScreen";
