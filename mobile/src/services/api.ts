import axios, { AxiosInstance, AxiosResponse, AxiosError } from 'axios';

// Trocar baseURL conforme ambiente
// Android Emulator: http://10.0.2.2:8080
// iOS Simulator: http://localhost:8080
// Celular Físico: http://SEU_IP_LOCAL:8080 (ex: http://192.168.1.100:8080)

const api: AxiosInstance = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token quando tiver autenticação
api.interceptors.request.use(
  (config) => {
    // const token = await getToken(); // Implementar depois
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Interceptor para tratar erros
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: AxiosError) => {
    if (error.response) {
      console.error('Erro na resposta:', error.response.data);
    } else if (error.request) {
      console.error('Erro na requisição:', error.request);
    } else {
      console.error('Erro:', error.message);
    }
    return Promise.reject(error);
  }
);

export default api;
