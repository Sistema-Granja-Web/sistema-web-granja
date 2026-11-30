import { Component, OnInit, LOCALE_ID } from '@angular/core';
import { CommonModule, registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { MenuLateralComponent } from '../../components/menu-lateral/menu-lateral.component';
import { AuthService } from '../../services/auth.service';
import {
  ProdutoService,
  ProdutoResponse,
} from '../../services/produto.service';

registerLocaleData(localePt);

@Component({
  selector: 'app-meus-produtos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MenuLateralComponent],
  providers: [{ provide: LOCALE_ID, useValue: 'pt-BR' }],
  templateUrl: './meus-produtos.component.html',
  styleUrl: './meus-produtos.component.scss',
})
export class MeusProdutosComponent implements OnInit {
  meusProdutos: ProdutoResponse[] = [];
  produtoForm: FormGroup;
  modalAberto = false;
  modoEdicao = false;
  produtoEditandoId: number | null = null;
  nomeUsuario = '';
  carregando = false;
  salvando = false;
  erroMensagem: string | null = null;
  usuarioLogado = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private produtoService: ProdutoService,
  ) {
    this.produtoForm = this.fb.group({
      nome: ['', Validators.required],
      imagem: ['', Validators.required],
      valor: [null, [Validators.required, Validators.min(0.01)]],
      unidade: ['', Validators.required],
      possuiEstoque: [true, Validators.required],
    });
  }

  ngOnInit(): void {
    const token = this.authService.getToken();
    const nomeSalvo = this.authService.getNomeUsuario();

    this.usuarioLogado = Boolean(token);
    if (this.usuarioLogado && nomeSalvo) {
      this.nomeUsuario = nomeSalvo;
    }

    this.carregarMeusProdutos();
  }

  carregarMeusProdutos(): void {
    this.carregando = true;
    this.erroMensagem = null;

    this.produtoService.listarMeusProdutos().subscribe({
      next: (produtos) => {
        this.meusProdutos = produtos;
        this.carregando = false;
      },
      error: (err) => {
        this.carregando = false;
        this.erroMensagem =
          err.error?.erro || 'Erro ao carregar seus produtos.';
      },
    });
  }

  aoSelecionarArquivo(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const arquivo = input.files[0];
    const leitor = new FileReader();
    leitor.onload = () => {
      if (typeof leitor.result === 'string') {
        this.produtoForm.patchValue({ imagem: leitor.result });
      }
    };
    leitor.readAsDataURL(arquivo);
  }

  abrirModalNovo(): void {
    this.modoEdicao = false;
    this.produtoEditandoId = null;
    this.erroMensagem = null;
    this.produtoForm.reset({
      nome: '',
      imagem: '',
      valor: null,
      unidade: '',
      possuiEstoque: true,
    });
    this.modalAberto = true;
  }

  editarProduto(produto: ProdutoResponse): void {
    this.modoEdicao = true;
    this.produtoEditandoId = produto.id;
    this.erroMensagem = null;

    this.produtoForm.patchValue({
      nome: produto.nome,
      imagem: produto.imagem,
      valor: produto.valor,
      unidade: produto.unidade,
      possuiEstoque: produto.possuiEstoque,
    });

    this.modalAberto = true;
  }

  fecharModal(): void {
    this.modalAberto = false;
    this.erroMensagem = null;
    this.produtoForm.reset({ possuiEstoque: true });
  }

  salvarProduto(): void {
    if (this.produtoForm.invalid) return;

    this.salvando = true;
    this.erroMensagem = null;

    const raw = this.produtoForm.value;
    const valorNumerico =
      typeof raw.valor === 'string'
        ? Number(raw.valor.replace(',', '.'))
        : Number(raw.valor);

    const payload = {
      nome: raw.nome,
      imagem: raw.imagem,
      valor: valorNumerico,
      unidade: raw.unidade,
      possuiEstoque: Boolean(raw.possuiEstoque),
    };

    const requisicao$ =
      this.modoEdicao && this.produtoEditandoId !== null
        ? this.produtoService.atualizar(this.produtoEditandoId, payload)
        : this.produtoService.cadastrar(payload);

    requisicao$.subscribe({
      next: () => {
        this.salvando = false;
        this.fecharModal();
        this.carregarMeusProdutos();
      },
      error: (err) => {
        this.salvando = false;
        this.erroMensagem =
          err.error?.erro || 'Não foi possível salvar o produto.';
      },
    });
  }

  excluirProduto(id: number): void {
    if (!confirm('Tem certeza que deseja excluir este produto?')) return;

    this.produtoService.excluir(id).subscribe({
      next: () => {
        this.carregarMeusProdutos();
      },
      error: (err) => {
        this.erroMensagem =
          err.error?.erro || 'Não foi possível excluir o produto.';
      },
    });
  }
}
