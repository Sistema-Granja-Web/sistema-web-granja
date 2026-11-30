import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

export interface FornecedorCadastroRequest {
  nome: string;
  cnpj: string;
  endereco: string;
  telefone: string;
  email: string;
  senha: string;
}

export interface FornecedorResponse {
  nome: string;
  cnpj: string;
  endereco: string;
  telefone: string;
  email: string;
  ativo: boolean;
}

export interface FornecedorAtualizacaoRequest {
  nome: string;
  cnpj: string;
  endereco: string;
  telefone: string;
  email: string;
  senha?: string;
}

@Injectable({
  providedIn: 'root'
})
export class FornecedorService {
  private apiUrl = `${environment.apiUrl}/api/fornecedor`;

  constructor(private http: HttpClient) {}

  cadastrar(dados: FornecedorCadastroRequest): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/cadastro`, dados);
  }

  listarTodos(): Observable<FornecedorResponse[]> {
    return this.http.get<FornecedorResponse[]>(this.apiUrl);
  }

  excluir(email: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${encodeURIComponent(email)}`);
  }

  atualizarMeusDados(dados: FornecedorAtualizacaoRequest): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/meus-dados`, dados);
  }

  buscarMeusDados(): Observable<FornecedorResponse> {
    return this.http.get<FornecedorResponse>(`${this.apiUrl}/meus-dados`);
  }
}
