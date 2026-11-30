import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { MenuLateralComponent } from '../../components/menu-lateral/menu-lateral.component';
import { AuthService } from '../../services/auth.service';
import { FornecedorService } from '../../services/fornecedor.service';

@Component({
  selector: 'app-minha-conta',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MenuLateralComponent],
  templateUrl: './minha-conta.component.html',
  styleUrl: './minha-conta.component.scss',
})
export class MinhaContaComponent implements OnInit {
  contaForm: FormGroup;
  mostrarSenha = false;
  mensagemSucesso = false;
  mensagemErro: string | null = null;
  salvando = false;
  nomeUsuario = '';
  private emailOriginal = '';
  usuarioLogado = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService,
    private fornecedorService: FornecedorService,
  ) {
    this.contaForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      cnpj: [
        '',
        [
          Validators.required,
          Validators.pattern(/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/),
        ],
      ],
      endereco: ['', Validators.required],
      telefone: [
        '',
        [Validators.required, Validators.pattern(/^\(\d{2}\)\s\d{4,5}-\d{4}$/)],
      ],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.minLength(6)]],
    });
  }

  ngOnInit(): void {
    const token = this.authService.getToken();
    const nomeSalvo = this.authService.getNomeUsuario();

    this.usuarioLogado = Boolean(token);
    if (this.usuarioLogado && nomeSalvo) {
      this.nomeUsuario = nomeSalvo;
    }

    this.carregarDadosConta();
  }

  carregarDadosConta(): void {
    this.mensagemErro = null;

    this.fornecedorService.buscarMeusDados().subscribe({
      next: (dados) => {
        this.emailOriginal = dados.email;
        this.nomeUsuario = dados.nome;
        this.authService.atualizarNomeUsuario(dados.nome);

        this.contaForm.patchValue({
          nome: dados.nome,
          cnpj: dados.cnpj,
          endereco: dados.endereco,
          telefone: dados.telefone,
          email: dados.email,
          senha: '',
        });
      },
      error: (err) => {
        this.mensagemErro =
          err.error?.erro || 'Não foi possível carregar os dados da conta.';
      },
    });
  }

  aplicarMascaraCnpj(event: any): void {
    let valor = event.target.value.replace(/\D/g, '');
    if (valor.length > 14) {
      valor = valor.substring(0, 14);
    }

    valor = valor.replace(/^(\d{2})(\d)/, '$1.$2');
    valor = valor.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
    valor = valor.replace(/\.(\d{3})(\d)/, '.$1/$2');
    valor = valor.replace(/(\d{4})(\d)/, '$1-$2');

    this.contaForm.get('cnpj')?.setValue(valor, { emitEvent: false });
  }

  aplicarMascaraTelefone(event: any): void {
    let valor = event.target.value.replace(/\D/g, '');
    if (valor.length > 11) {
      valor = valor.substring(0, 11);
    }

    if (valor.length > 10) {
      valor = valor.replace(/^(\d{2})(\d{5})(\d{4}).*/, '($1) $2-$3');
    } else if (valor.length > 6) {
      valor = valor.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, '($1) $2-$3');
    } else if (valor.length > 2) {
      valor = valor.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
    } else if (valor.length > 0) {
      valor = valor.replace(/^(\d*)/, '($1');
    }

    this.contaForm.get('telefone')?.setValue(valor, { emitEvent: false });
  }

  visibilidadeSenha(): void {
    this.mostrarSenha = !this.mostrarSenha;
  }

  onSubmit(): void {
    if (this.contaForm.invalid) return;

    this.salvando = true;
    this.mensagemSucesso = false;
    this.mensagemErro = null;

    const { nome, cnpj, endereco, telefone, email, senha } =
      this.contaForm.value;
    const senhaLimpa = senha ? senha.trim() : '';
    const mudouSenha = senhaLimpa.length > 0;
    const mudouEmail = Boolean(
      this.emailOriginal && this.emailOriginal !== email,
    );

    const payload: {
      nome: string;
      cnpj: string;
      endereco: string;
      telefone: string;
      email: string;
      senha?: string;
    } = {
      nome,
      cnpj,
      endereco,
      telefone,
      email,
    };

    if (mudouSenha) {
      payload.senha = senhaLimpa;
    }

    this.fornecedorService.atualizarMeusDados(payload).subscribe({
      next: () => {
        this.salvando = false;

        if (mudouEmail || mudouSenha) {
          this.authService.limparSessao();
          this.router.navigate(['/login']);
          return;
        }

        this.authService.atualizarNomeUsuario(nome);
        this.nomeUsuario = nome;
        this.contaForm.patchValue({ senha: '' });
        this.mensagemSucesso = true;
        setTimeout(() => (this.mensagemSucesso = false), 3000);
      },
      error: (err) => {
        this.salvando = false;
        if (err.error?.erro) {
          this.mensagemErro = err.error.erro;
        } else if (err.error && typeof err.error === 'object') {
          const primeiraMensagem = Object.values(err.error)[0];
          this.mensagemErro = String(primeiraMensagem);
        } else {
          this.mensagemErro = 'Não foi possível atualizar os dados da conta.';
        }
      },
    });
  }
}
