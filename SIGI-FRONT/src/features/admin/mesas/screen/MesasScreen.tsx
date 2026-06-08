import React from 'react';
import { Box } from '@mui/material';
import { CabeceraPagina } from '../../../../common/components/sistema';

export const MesasScreen: React.FC = () => {
  return (
    <Box>
      <CabeceraPagina
        breadcrumbs={[
          { label: "Panel administrativo", href: "/admin/dashboard" },
          { label: "Mesas de examen" }
        ]}
        titulo="Mesas de Examen"
        descripcion="Administración de las mesas de examen por carrera y materia."
      />
    </Box>
  );
};
