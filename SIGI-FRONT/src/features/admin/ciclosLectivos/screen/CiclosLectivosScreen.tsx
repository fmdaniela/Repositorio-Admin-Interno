import React from 'react';
import { Box } from '@mui/material';
import { CabeceraPagina } from '../../../../common/components/sistema';

export const CiclosLectivosScreen: React.FC = () => {
  return (
    <Box>
      <CabeceraPagina
        breadcrumbs={[
          { label: "Panel administrativo", href: "/admin/dashboard" },
          { label: "Ciclos Lectivos" }
        ]}
        titulo="Ciclos Lectivos"
        descripcion="Gestión de los períodos académicos del instituto."
      />
    </Box>
  );
};
