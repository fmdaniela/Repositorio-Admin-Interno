import React from 'react';
import { Box } from '@mui/material';
import { CabeceraPagina } from '../../../../common/components/sistema';

export const TurnosScreen: React.FC = () => {
  return (
    <Box>
      <CabeceraPagina
        breadcrumbs={[
          { label: "Panel administrativo", href: "/admin/dashboard" },
          { label: "Turnos de examen" }
        ]}
        titulo="Turnos de Examen"
        descripcion="Gestión de los turnos de examen disponibles."
      />
    </Box>
  );
};
