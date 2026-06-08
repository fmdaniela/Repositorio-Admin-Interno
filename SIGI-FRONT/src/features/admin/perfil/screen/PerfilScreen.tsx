import React from 'react';
import { Box } from '@mui/material';
import { CabeceraPagina } from '../../../../common/components/sistema';

export const PerfilScreen: React.FC = () => {
  return (
    <Box>
      <CabeceraPagina
        breadcrumbs={[
          { label: "Panel administrativo", href: "/admin/dashboard" },
          { label: "Mi perfil" }
        ]}
        titulo="Mi Perfil"
        descripcion="Información personal y configuración de la cuenta."
      />
    </Box>
  );
};
