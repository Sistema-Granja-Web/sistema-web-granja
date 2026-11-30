import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuLateralComponent } from '../../components/menu-lateral/menu-lateral.component';
import { AuthService } from '../../services/auth.service';
import {
  FornecedorService,
  FornecedorResponse,
} from '../../services/fornecedor.service';

@Component({
  selector: 'app-fornecedores',
  standalone: true,
  imports: [CommonModule, MenuLateralComponent],
  templateUrl: './fornecedores.component.html',
  styleUrl: './fornecedores.component.scss',
})
export class FornecedoresComponent implements OnInit {
  nomeUsuario = '';
  listaFornecedores: FornecedorResponse[] = [];
  fornecedoresFiltrados: FornecedorResponse[] = [];
  termoPesquisa = '';
  carregando = false;
  erroMensagem: string | null = null;
  usuarioLogado = false;

  constructor(
    private authService: AuthService,
    private fornecedorService: FornecedorService,
  ) {}

  ngOnInit(): void {
    const token = this.authService.getToken();
    const nomeSalvo = this.authService.getNomeUsuario();

    this.usuarioLogado = Boolean(token);
    if (this.usuarioLogado && nomeSalvo) {
      this.nomeUsuario = nomeSalvo;
    }

    this.carregarFornecedores();
  }

  carregarFornecedores(): void {
    this.carregando = true;
    this.erroMensagem = null;

    this.fornecedorService.listarTodos().subscribe({
      next: (fornecedores) => {
        this.listaFornecedores = fornecedores;
        this.filtrarFornecedores();
        this.carregando = false;
      },
      error: (err) => {
        this.carregando = false;
        this.erroMensagem = err.error?.erro || 'Erro ao carregar fornecedores.';
      },
    });
  }

  aoPesquisar(event: Event): void {
    this.termoPesquisa = (event.target as HTMLInputElement).value
      .trim()
      .toLowerCase();
    this.filtrarFornecedores();
  }

  filtrarFornecedores(): void {
    if (!this.termoPesquisa) {
      this.fornecedoresFiltrados = [...this.listaFornecedores];
      return;
    }

    this.fornecedoresFiltrados = this.listaFornecedores.filter(
      (forn) =>
        forn.nome.toLowerCase().includes(this.termoPesquisa) ||
        forn.cnpj.toLowerCase().includes(this.termoPesquisa) ||
        forn.email.toLowerCase().includes(this.termoPesquisa) ||
        forn.endereco.toLowerCase().includes(this.termoPesquisa) ||
        forn.telefone.toLowerCase().includes(this.termoPesquisa),
    );
  }

  excluirFornecedor(fornecedor: FornecedorResponse): void {
    if (!fornecedor.ativo) return;

    if (
      !confirm(`Deseja realmente inativar o fornecedor "${fornecedor.nome}"?`)
    )
      return;

    this.erroMensagem = null;
    this.fornecedorService.excluir(fornecedor.email).subscribe({
      next: () => {
        this.carregarFornecedores();
      },
      error: (err) => {
        this.erroMensagem =
          err.error?.erro || 'Não foi possível excluir o fornecedor.';
      },
    });
  }
}
