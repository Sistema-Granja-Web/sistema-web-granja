import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  loginForm: FormGroup;
  erroLogin: string | null = null;
  carregando = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      senha: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.carregando = true;
    this.erroLogin = null;

    this.authService.login(this.loginForm.value).subscribe({
      next: () => {
        this.carregando = false;
        this.router.navigate(['/produtos']);
      },
      error: (err) => {
        this.carregando = false;
        this.erroLogin = err.error?.erro || err.error?.mensagem || 'Falha ao conectar com o servidor.';
      }
    });
  }

  criarUsuario(): void {
    this.router.navigate(['/cadastro']);
  }

  continuarSemLogin(): void {
    this.authService.limparSessao();
    this.router.navigate(['/produtos']);
  }
}
