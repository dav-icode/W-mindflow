// Tipos de resposta da API
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Tipo de usuário
export interface User {
  id: number;
  email: string;
  nome: string;
  createdAt?: string;
  updatedAt?: string;
}

// Tipo de nota
export interface Nota {
  id: number;
  titulo: string;
  conteudo: string;
  userId: number;
  createdAt: string;
  updatedAt: string;
}

// Tipo de tarefa
export interface Tarefa {
  id: number;
  titulo: string;
  descricao?: string;
  concluida: boolean;
  userId: number;
  createdAt: string;
  updatedAt: string;
}

// Tipo de tag
export interface Tag {
  id: number;
  nome: string;
  cor: string;
}

// Tipo de categoria
export interface Categoria {
  id: number;
  nome: string;
  icone?: string;
}
