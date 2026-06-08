import { CareerData, Materia, Correlatividad, TarjetaExtra } from "../features/admin/carreras/screen/GestionCarrerasScreen";

interface CarreraWithRelations {
  id: number;
  codigo: string;
  nombre: string;
  tipo: "permanente" | "a_termino";
  activo: boolean;
  imagen: string | null;
  descripcion: string | null;
  dossier: string | null;
  subtitulo: string | null;
  dossierPdfTamaño: string | null;
  idAdministrativo: number;
  planesEstudios?: PlanEstudio[];
  informacionesExtra?: InformacionExtra[];
}

interface PlanEstudio {
  id: number;
  version: string;
  fechaDeAprobacion: string;
  fechaDeCierre: string;
  duracionEnAnios: number;
  estado: string | null;
  planPdfNombre: string | null;
  unidadesCurriculares?: UnidadCurricular[];
  correlatividades?: CorrelatividadData[];
}

interface UnidadCurricular {
  id: number;
  nombre: string;
  duracion: "anual" | "cuatrimestral";
  cargaHoraria: number;
  cuatrimestre: "primero" | "segundo" | null;
}

interface CorrelatividadData {
  id: number;
  unidadCurricular?: UnidadCurricular;
  unidadCurricularCorrelativa?: UnidadCurricular;
  condicion: string;
}

interface InformacionExtra {
  id: number;
  titulo: string;
  descripcion: string;
}

export const mapCarreraToCareerData = (carrera: CarreraWithRelations): CareerData => {
  // Obtener el plan de estudio vigente (el primero activo)
  const planVigente = carrera.planesEstudios?.find((p: PlanEstudio) => p.estado === "Vigente" || p.estado === "activo") || carrera.planesEstudios?.[0];
  
  // Mapear unidades curriculares a materias
  const materias: Materia[] = planVigente?.unidadesCurriculares?.map((uc: UnidadCurricular) => ({
    id: `m${uc.id}`,
    nombre: uc.nombre,
    tipo: uc.duracion === "anual" ? "Anual" : "Cuatrimestral",
    año: uc.cuatrimestre ? `${uc.cuatrimestre === "primero" ? "1er" : "2do"} Cuatrimestre` : "Anual",
    meses: uc.duracion === "anual" ? 8 : 4,
    cargaHoraria: uc.cargaHoraria,
    modalidad: "Virtual",
    cuatrimestre: uc.cuatrimestre === "primero" ? "Primer Cuatrimestre" : uc.cuatrimestre === "segundo" ? "Segundo Cuatrimestre" : "Primer Cuatrimestre",
    descripcion: "",
  })) || [];

  // Mapear correlatividades
  const correlatividades: Correlatividad[] = planVigente?.correlatividades?.map((c: CorrelatividadData) => ({
    id: `c${c.id}`,
    materia: c.unidadCurricular?.nombre || "",
    requiere: c.unidadCurricularCorrelativa?.nombre || "",
    condicion: c.condicion,
  })) || [];

  // Mapear información extra a tarjetas extra
  const tarjetasExtra: TarjetaExtra[] = carrera.informacionesExtra?.map((ie: InformacionExtra) => ({
    id: `ie${ie.id}`,
    titulo: ie.titulo,
    contenido: ie.descripcion,
  })) || [];

  return {
    titulo: carrera.nombre,
    codigoInterno: carrera.codigo,
    tipoCarrera: carrera.tipo === "permanente" ? "Permanente" : "A Término",
    estadoAcademico: carrera.activo ? "activo" : "en_revision",
    subtitulo: carrera.subtitulo || "",
    descripcionDetallada: carrera.descripcion || "",
    dossierPdfNombre: carrera.dossier || "",
    dossierPdfTamaño: carrera.dossierPdfTamaño || "",
    tarjetasExtra,
    planVersion: planVigente?.version || "",
    planDuracionTot: planVigente?.duracionEnAnios ? `${planVigente.duracionEnAnios} Años` : "",
    planFechaResolucion: planVigente?.fechaDeAprobacion || "",
    planEstado: planVigente?.estado || "",
    planPdfNombre: planVigente?.planPdfNombre || "",
    materias,
    correlatividades,
  };
};
