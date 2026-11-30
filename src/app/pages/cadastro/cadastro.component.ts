import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { FornecedorService } from '../../services/fornecedor.service';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.scss'
})
export class CadastroComponent {
  cadastroForm: FormGroup;
  mostrarSenha = false;
  mostrarConfirmarSenha = false;
  carregando = false;
  erroCadastro: string | null = null;
  sucessoCadastro = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private fornecedorService: FornecedorService
  ) {
    this.cadastroForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      cnpj: ['', [Validators.required, Validators.pattern(/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/)]],
      endereco: ['', Validators.required],
      telefone: ['', [Validators.required, Validators.pattern(/^\(\d{2}\)\s\d{4,5}-\d{4}$/)]],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.required, Validators.minLength(6)]],
      confirmarSenha: ['', Validators.required]
    }, { validators: this.validarSenhasIguais });
  }

  aplicarMascaraCnpj(event: any) {
    let valor = event.target.value.replace(/\D/g, '');
    if (valor.length > 14) {
      valor = valor.substring(0, 14);
    }

    valor = valor.replace(/^(\d{2})(\d)/, '$1.$2');
    valor = valor.replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3');
    valor = valor.replace(/\.(\d{3})(\d)/, '.$1/$2');
    valor = valor.replace(/(\d{4})(\d)/, '$1-$2');

    this.cadastroForm.get('cnpj')?.setValue(valor, { emitEvent: false });
  }

  aplicarMascaraTelefone(event: any) {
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

    this.cadastroForm.get('telefone')?.setValue(valor, { emitEvent: false });
  }

  validarSenhasIguais(grupo: AbstractControl): ValidationErrors | null {
    const senha = grupo.get('senha')?.value;
    const confirmarSenha = grupo.get('confirmarSenha')?.value;
    return senha === confirmarSenha ? null : { senhasDiferentes: true };
  }

  visibilidadeSenha() {
    this.mostrarSenha = !this.mostrarSenha;
  }

  visibilidadeConfirmarSenha() {
    this.mostrarConfirmarSenha = !this.mostrarConfirmarSenha;
  }

  onSubmit() {
    if (this.cadastroForm.invalid) return;

    this.carregando = true;
    this.erroCadastro = null;

    const { confirmarSenha, ...dadosCadastro } = this.cadastroForm.value;

    this.fornecedorService.cadastrar(dadosCadastro).subscribe({
      next: () => {
        this.carregando = false;
        this.sucessoCadastro = true;
      },
      error: (err) => {
        this.carregando = false;
        if (err.error?.erro) {
          this.erroCadastro = err.error.erro;
        } else if (err.error && typeof err.error === 'object') {
          const primeiraMensagem = Object.values(err.error)[0];
          this.erroCadastro = String(primeiraMensagem);
        } else {
          this.erroCadastro = 'Erro ao realizar cadastro. Verifique os dados e tente novamente.';
        }
      }
    });
  }

  voltarLogin() {
    this.router.navigate(['/login']);
  }
}
