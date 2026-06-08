import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Importamos tu componente principal real
import './index.css';    // Si tenés estilos globales o Tailwind, asegúrate de importar su CSS acá

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Renderizamos directamente App, que ya tiene adentro el Theme y las rutas */}
    <App />
  </React.StrictMode>
);



// src/main.tsx
// import React from 'react';
// import ReactDOM from 'react-dom/client';
// import { BrowserRouter } from 'react-router-dom';  // ← Importar
// import { ThemeProvider } from '@mui/material/styles';
// import { SistemaDemo } from './pages/SistemaDemo';
// import { sistemaTheme } from './common/components/sistema/theme';
// // import { Dashboard } from './common/components/sistema/Dashboard';

// ReactDOM.createRoot(document.getElementById('root')!).render(
//   <React.StrictMode>
//     <BrowserRouter> 
//       <ThemeProvider theme={sistemaTheme}>
//         <SistemaDemo /> 
//         {/* <Dashboard /> */}
//       </ThemeProvider>
//     </BrowserRouter>
//   </React.StrictMode>
// );
