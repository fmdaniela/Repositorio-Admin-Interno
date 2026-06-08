import React from 'react';
import { Box } from '@mui/material';
import { CabeceraPagina } from '../../../../common/components/sistema';

export const MabsScreen: React.FC = () => {
  return (
    <Box>
      <CabeceraPagina
        breadcrumbs={[
          { label: "Panel administrativo", href: "/admin/dashboard" },
          { label: "MABS" }
        ]}
        titulo="MABS"
        descripcion="Gestión de Módulos de Acompañamiento y Bienestar Estudiantil."
      />
    </Box>
  );
};
