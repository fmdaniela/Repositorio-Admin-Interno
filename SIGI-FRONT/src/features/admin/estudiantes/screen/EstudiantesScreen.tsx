import React from 'react';
import { Box } from '@mui/material';
import { CabeceraPagina } from '../../../../common/components/sistema';

export const EstudiantesScreen: React.FC = () => {
  return (
    <Box>
      <CabeceraPagina
        breadcrumbs={[
          { label: "Panel administrativo", href: "/admin/dashboard" },
          { label: "Estudiantes" }
        ]}
        titulo="Estudiantes"
        descripcion="Gestión del alumnado del instituto."
      />
    </Box>
  );
};
