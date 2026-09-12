import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuLateralComponent } from '../../components/menu-lateral/menu-lateral.component';

@Component({
  selector: 'app-fornecedores',
  standalone: true,
  imports: [CommonModule, MenuLateralComponent, MenuLateralComponent],
  templateUrl: './fornecedores.component.html',
  styleUrl: './fornecedores.component.scss'
})
export class FornecedoresComponent {
  listaFornecedores = [
    { nome: 'Fornec1', cnpj: '11.0000/001-56', endereco: 'Rua A, S/N', telefone: '(86)99955-5556' },
    { nome: 'LojaA', cnpj: '11.0000/003-88', endereco: 'Rua 59, S/N', telefone: '(86)99999-1111' }
  ];
}