export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  status: number;
}

// CORRECCIÓN CON GENÉRICOS: <T> permite que la respuesta se adapte al DTO del repositorio
export const handleApiError = <T = unknown>(error: unknown): ApiResponse<T> => {
  const axiosError = error as { 
    response?: { status: number; data?: { message?: string } }; 
    request?: unknown; 
    message?: string 
  };

  if (axiosError.response) {
    return {
      data: null,
      error: axiosError.response.data?.message || 'Error en la petición',
      status: axiosError.response.status,
    };
  } else if (axiosError.request) {
    return {
      data: null,
      error: 'No se pudo conectar con el servidor',
      status: 0,
    };
  }
  
  return {
    data: null,
    error: axiosError.message || 'Error inesperado',
    status: 500,
  };
};

// export interface ApiResponse<T> {
//   data: T | null;
//   error: string | null;
//   status: number;
// }

// export const handleApiError = (error: any): ApiResponse<any> => {
//   if (error.response) {
//     return {
//       data: null,
//       error: error.response.data.message || 'Error en la petición',
//       status: error.response.status,
//     };
//   } else if (error.request) {
//     return {
//       data: null,
//       error: 'No se pudo conectar con el servidor',
//       status: 0,
//     };
//   }
//   return {
//     data: null,
//     error: error.message || 'Error inesperado',
//     status: 500,
//   };
// };
