import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MenuLateralComponent } from '../../components/menu-lateral/menu-lateral.component';

@Component({
  selector: 'app-minha-conta',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MenuLateralComponent],
  templateUrl: './minha-conta.component.html',
  styleUrl: './minha-conta.component.scss'
})
export class MinhaContaComponent implements OnInit {
  contaForm: FormGroup;
  mostrarSenha = false;
  mensagemSucesso = false;

  constructor(private fb: FormBuilder) {
    this.contaForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      cnpj: ['', [Validators.required, Validators.pattern(/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/)]],
      endereco: ['', Validators.required],
      telefone: ['', [Validators.required, Validators.pattern(/^\(\d{2}\)\s\d{4,5}-\d{4}$/)]],
      email: ['', [Validators.required, Validators.email]],
      senha: ['', [Validators.minLength(6)]] 
    });
  }

  ngOnInit() {
    this.contaForm.patchValue({
      nome: 'Fornec1',
      cnpj: '11.000.001/0001-56',
      endereco: 'Rua A, S/N',
      telefone: '(86) 99955-5556',
      email: 'fornec1@granja.com'
    });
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

    this.contaForm.get('cnpj')?.setValue(valor, { emitEvent: false });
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

    this.contaForm.get('telefone')?.setValue(valor, { emitEvent: false });
  }

  visibilidadeSenha() {
    this.mostrarSenha = !this.mostrarSenha;
  }

  onSubmit() {
    if (this.contaForm.valid) {
      this.mensagemSucesso = true;
      setTimeout(() => this.mensagemSucesso = false, 3000);
    }
  }
}