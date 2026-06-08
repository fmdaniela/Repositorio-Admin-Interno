import React from 'react';
import { Box } from '@mui/material';
import { CabeceraPagina } from '../../../../common/components/sistema';

export const DocentesScreen: React.FC = () => {
  return (
    <Box>
      <CabeceraPagina
        breadcrumbs={[
          { label: "Panel administrativo", href: "/admin/dashboard" },
          { label: "Docentes" }
        ]}
        titulo="Docentes"
        descripcion="Administración del plantel docente del instituto."
      />
    </Box>
  );
};
