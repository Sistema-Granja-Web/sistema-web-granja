import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../environments/environment';

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface LoginResponse {
  mensagem: string;
  nome: string;
  email: string;
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/api/auth`;

  constructor(private http: HttpClient) {}

  login(credenciais: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, credenciais).pipe(
      tap((resposta) => {
        if (resposta && resposta.token) {
          localStorage.setItem('swg_token', resposta.token);
          localStorage.setItem('swg_email', resposta.email);
          localStorage.setItem('swg_nome', resposta.nome);
        }
      })
    );
  }

  logout(): Observable<void> {
    const token = this.getToken();
    return this.http.post<void>(
      `${this.apiUrl}/logout`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    ).pipe(
      tap(() => this.limparSessao())
    );
  }

  limparSessao(): void {
    localStorage.removeItem('swg_token');
    localStorage.removeItem('swg_email');
    localStorage.removeItem('swg_nome');
  }

  getToken(): string | null {
    return localStorage.getItem('swg_token');
  }

  getNomeUsuario(): string | null {
    return localStorage.getItem('swg_nome');
  }

  estaLogado(): boolean {
    return !!this.getToken();
  }

  getEmailUsuario(): string | null {
    return localStorage.getItem('swg_email');
  }

  atualizarNomeUsuario(nome: string): void {
    localStorage.setItem('swg_nome', nome);
  }
}
