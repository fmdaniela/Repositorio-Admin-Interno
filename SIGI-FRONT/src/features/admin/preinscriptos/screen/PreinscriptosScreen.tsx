import React from 'react';
import { Box } from '@mui/material';
import { CabeceraPagina } from '../../../../common/components/sistema';

export const PreinscriptosScreen: React.FC = () => {
  return (
    <Box>
      <CabeceraPagina
        breadcrumbs={[
          { label: "Panel administrativo", href: "/admin/dashboard" },
          { label: "Preinscriptos" }
        ]}
        titulo="Preinscriptos"
        descripcion="Administración de estudiantes preinscriptos a las carreras."
      />
    </Box>
  );
};
