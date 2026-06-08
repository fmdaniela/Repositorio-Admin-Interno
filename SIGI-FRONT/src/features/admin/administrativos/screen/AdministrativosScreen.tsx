import React from 'react';
import { Box } from '@mui/material';
import { CabeceraPagina } from '../../../../common/components/sistema';

export const AdministrativosScreen: React.FC = () => {
  return (
    <Box>
      <CabeceraPagina
        breadcrumbs={[
          { label: "Panel administrativo", href: "/admin/dashboard" },
          { label: "Administrativos" }
        ]}
        titulo="Administrativos"
        descripcion="Gestión del personal administrativo del instituto."
      />
    </Box>
  );
};
