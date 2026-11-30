import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface FornecedorResumo {
  nome: string;
  contato: string;
  localizacao: string;
}

export interface ProdutoResponse {
  id: number;
  nome: string;
  imagem: string;
  valor: number;
  unidade: string;
  possuiEstoque: boolean;
  fornecedor: FornecedorResumo;
}

export interface ProdutoRequest {
  nome: string;
  imagem: string;
  valor: number;
  unidade: string;
  possuiEstoque: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {
  private apiUrl = `${environment.apiUrl}/api/produto`;

  constructor(private http: HttpClient) {}

  listarTodos(): Observable<ProdutoResponse[]> {
    return this.http.get<ProdutoResponse[]>(this.apiUrl);
  }

  listarMeusProdutos(): Observable<ProdutoResponse[]> {
    return this.http.get<ProdutoResponse[]>(`${this.apiUrl}/meus-produtos`);
  }

  cadastrar(dados: ProdutoRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/cadastro`, dados);
  }

  atualizar(id: number, dados: ProdutoRequest): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, dados);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
