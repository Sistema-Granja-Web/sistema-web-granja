import { Component, OnInit, LOCALE_ID } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { MenuLateralComponent } from '../../components/menu-lateral/menu-lateral.component';
import { AuthService } from '../../services/auth.service';
import { ProdutoService, ProdutoResponse, FornecedorResumo } from '../../services/produto.service';

registerLocaleData(localePt);

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule, MenuLateralComponent],
  providers: [{ provide: LOCALE_ID, useValue: 'pt-BR' }],
  templateUrl: './produtos.component.html',
  styleUrl: './produtos.component.scss'
})
export class ProdutosComponent implements OnInit {
  listaProdutos: ProdutoResponse[] = [];
  produtosFiltrados: ProdutoResponse[] = [];
  fornecedoresUnicos: string[] = [];

  filtroFornecedor: string = '';
  filtroPreco: string = '';

  modalAberto = false;
  fornecedorSelecionado: FornecedorResumo | null = null;
  nomeUsuario: string = '';
  carregando = false;
  erroCarregamento: string | null = null;
  usuarioLogado = false;

  constructor(
    private authService: AuthService,
    private produtoService: ProdutoService
  ) {}

  ngOnInit(): void {
  const token = this.authService.getToken();
  const nomeSalvo = this.authService.getNomeUsuario();

  this.usuarioLogado = Boolean(token);
  if (this.usuarioLogado && nomeSalvo) {
    this.nomeUsuario = nomeSalvo;
  }

  this.carregarProdutos();
}

  carregarProdutos(): void {
    this.carregando = true;
    this.erroCarregamento = null;

    this.produtoService.listarTodos().subscribe({
      next: (produtos) => {
        this.listaProdutos = produtos.map(p => ({
          ...p,
          imagem: this.formatarImagemBase64(p.imagem)
        }));
        this.produtosFiltrados = [...this.listaProdutos];

        this.fornecedoresUnicos = [...new Set(this.listaProdutos.map(p => p.fornecedor.nome))];
        this.carregando = false;
      },
      error: (err) => {
        this.carregando = false;
        this.erroCarregamento = err.error?.erro || 'Não foi possível carregar os produtos.';
      }
    });
  }

  private formatarImagemBase64(imagem: string): string {
    if (!imagem) return '/assets/cartela-ovos-brancos.jpg';
    if (imagem.startsWith('data:image') || imagem.startsWith('http') || imagem.startsWith('/assets')) {
      return imagem;
    }
    return `data:image/jpeg;base64,${imagem}`;
  }

  aplicarFiltros(): void {
    let resultado = [...this.listaProdutos];

    if (this.filtroFornecedor) {
      resultado = resultado.filter(p => p.fornecedor.nome === this.filtroFornecedor);
    }

    if (this.filtroPreco === 'asc') {
      resultado.sort((a, b) => a.valor - b.valor);
    } else if (this.filtroPreco === 'desc') {
      resultado.sort((a, b) => b.valor - a.valor);
    }

    this.produtosFiltrados = resultado;
  }

  aoMudarFornecedor(event: Event): void {
    this.filtroFornecedor = (event.target as HTMLSelectElement).value;
    this.aplicarFiltros();
  }

  aoMudarPreco(event: Event): void {
    this.filtroPreco = (event.target as HTMLSelectElement).value;
    this.aplicarFiltros();
  }

  abrirModalFornecedor(fornecedor: FornecedorResumo): void {
    this.fornecedorSelecionado = fornecedor;
    this.modalAberto = true;
  }

  fecharModal(): void {
    this.modalAberto = false;
    this.fornecedorSelecionado = null;
  }
}
