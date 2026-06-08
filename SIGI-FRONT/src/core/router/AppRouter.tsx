import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { PublicLayout } from '../../layouts/PublicLayout';
import { LandingLayout } from '../../layouts/LandingLayout';
import { AdminLayout } from '../../layouts/AdminLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { AlumnosScreen } from '../../../example-front/screen/AlumnosScreen';
import { GestionCarrerasScreen, LandingCarrerasScreen, CAREER_DATASETS, type CareerData } from '../../features/admin/carreras';
import { DashboardScreen } from '../../features/admin/dashboard/screen/DashboardScreen';
import { PerfilScreen } from '../../features/admin/perfil/screen/PerfilScreen';
import { CiclosLectivosScreen } from '../../features/admin/ciclosLectivos/screen/CiclosLectivosScreen';
import { DocentesScreen } from '../../features/admin/docentes/screen/DocentesScreen';
import { TurnosScreen } from '../../features/admin/turnos/screen/TurnosScreen';
import { MesasScreen } from '../../features/admin/mesas/screen/MesasScreen';
import { EstudiantesScreen } from '../../features/admin/estudiantes/screen/EstudiantesScreen';
import { PreinscriptosScreen } from '../../features/admin/preinscriptos/screen/PreinscriptosScreen';
import { AdministrativosScreen } from '../../features/admin/administrativos/screen/AdministrativosScreen';
import { MabsScreen } from '../../features/admin/mabs/screen/MabsScreen';
import { PlanEstudiosScreen } from '../../features/admin/planEstudios/screen/PlanEstudiosScreen';
import { AUTH_TOKEN_STORAGE_KEY } from '../constants/auth.storage';

function LoginScreen() {
  const navigate = useNavigate();
  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold mb-4">Iniciar Sesión</h2>
      <p className="mb-4">Ingresa tus credenciales</p>
      <button
        type="button"
        onClick={() => {
          localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, 'dummy-token');
          navigate('/admin/dashboard', { replace: true });
        }}
        className="bg-indigo-600 text-white px-4 py-2 rounded"
      >
        Login de Prueba
      </button>
    </div>
  );
}

// Wrapper para LandingCarrerasScreen con props necesarios
function LandingCarrerasScreenWrapper() {
    const navigate = useNavigate();
    const location = useLocation();
    const handleBackToAdmin = (careerData?: CareerData) => {
      // Pasar los datos de vuelta al admin si se proporcionan
      navigate('/admin/carreras', { state: { careerData } });
    };

    // Usar datos pasados por navegación o datos de ejemplo por defecto
    const careerData = location.state?.careerData || CAREER_DATASETS.dw;

    return (
      <LandingCarrerasScreen
        careerData={careerData}
        onBackToAdmin={handleBackToAdmin}
      />
    );
  }

  // Wrapper para GestionCarrerasScreen con props necesarios
  function GestionCarrerasScreenWrapper() {
    const navigate = useNavigate();
    const location = useLocation();
    const handlePublish = (data: CareerData) => {
      console.log('Publicando carrera:', data);
      navigate('/carreras', { state: { careerData: data } });
    };

    // Usar datos pasados por navegación (al volver atrás) o datos de ejemplo por defecto
    const initialData = location.state?.careerData || CAREER_DATASETS.dw;

    return <GestionCarrerasScreen onPublish={handlePublish} initialData={initialData} />;
  }

  export const AppRouter = () => {
    return (
      <BrowserRouter>
        <Routes>
          {/* Rutas públicas */}
          <Route element={<PublicLayout />}>
            <Route path="/login" element={<LoginScreen />} />
          </Route>

          {/* Rutas públicas landing pages */}
          <Route element={<LandingLayout />}>
            <Route path="/carreras" element={
              <LandingCarrerasScreenWrapper />
            } />
          </Route>

          {/* Rutas privadas - ADMIN */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AdminLayout />}>
              {/* TODAS las rutas admin con prefijo /admin */}
              <Route path="/admin/dashboard" element={<DashboardScreen />} />
              <Route path="/admin/mi-perfil" element={<PerfilScreen />} />
              <Route path="/admin/carreras" element={<GestionCarrerasScreenWrapper />} />
              <Route path="/admin/ciclos-lectivos" element={<CiclosLectivosScreen />} />
              <Route path="/admin/docentes" element={<DocentesScreen />} />
              <Route path="/admin/turnos-examen" element={<TurnosScreen />} />
              <Route path="/admin/mesas-examen" element={<MesasScreen />} />
              <Route path="/admin/estudiantes" element={<EstudiantesScreen />} />
              <Route path="/admin/preinscriptos" element={<PreinscriptosScreen />} />
              <Route path="/admin/cooperadora" element={<div>Cooperadora</div>} />
              <Route path="/admin/administrativos" element={<AdministrativosScreen />} />
              <Route path="/admin/mabs" element={<MabsScreen />} />
              <Route path="/admin/plan-estudios" element={<PlanEstudiosScreen />} />
              <Route path="/admin/alumnos" element={<AlumnosScreen />} />

              {/* Redirecciones */}
              <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />
              <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
            </Route>
          </Route>

          {/* Ruta no encontrada */}
          <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    );
  };

