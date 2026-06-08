import React from 'react';
import { Box } from '@mui/material';
import { CabeceraPagina } from '../../../../common/components/sistema';

export const DashboardScreen: React.FC = () => {
  return (
    <Box>
      <CabeceraPagina
        breadcrumbs={[
          { label: "Panel administrativo", href: "/admin/dashboard" },
          { label: "Dashboard" }
        ]}
        titulo="Dashboard"
        descripcion="Panel principal con resúmenes y estadísticas del sistema."
      />
    </Box>
  );
};
