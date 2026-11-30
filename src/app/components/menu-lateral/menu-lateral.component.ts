import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-menu-lateral',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './menu-lateral.component.html',
  styleUrl: './menu-lateral.component.scss'
})
export class MenuLateralComponent implements OnInit {
  private readonly adminEmail = 'admin@admin.com';

  estaLogado = false;
  ehAdmin = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const token = this.authService.getToken();
    const email = this.authService.getEmailUsuario()?.trim().toLowerCase();

    this.estaLogado = Boolean(token && email);
    this.ehAdmin = this.estaLogado && email === this.adminEmail;
  }

  sair(): void {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: () => {
        this.authService.limparSessao();
        this.router.navigate(['/login']);
      }
    });
  }

  entrar(): void {
    this.router.navigate(['/login']);
  }
}
