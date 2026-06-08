import React from 'react';
import { Box } from '@mui/material';
import { CabeceraPagina } from '../../../../common/components/sistema';

export const PlanEstudiosScreen: React.FC = () => {
  return (
    <Box>
      <CabeceraPagina
        breadcrumbs={[
          { label: "Panel administrativo", href: "/admin/dashboard" },
          { label: "Plan de estudios" }
        ]}
        titulo="Plan de Estudios"
        descripcion="Administración de los planes de estudio por carrera."
      />
    </Box>
  );
};
