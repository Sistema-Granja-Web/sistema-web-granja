import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MenuLateralComponent } from '../../components/menu-lateral/menu-lateral.component';

@Component({
  selector: 'app-produtos',
  standalone: true,
  imports: [CommonModule, MenuLateralComponent],
  templateUrl: './produtos.component.html',
  styleUrl: './produtos.component.scss'
})
export class ProdutosComponent {
  listaProdutos = [
    {
      id: 1,
      nome: 'Ovos Brancos',
      preco: 'R$15,00',
      unidade: 'cartela',
      imagem: '/assets/cartela-ovos-brancos.jpg',
      fornecedor: {
        nome: 'Fornec1',
        contato: '(86) 99955-5556',
        localizacao: 'Rua A, S/N, Bairro Centro'
      }
    },
    {
      id: 2,
      nome: 'Ovos Caipira',
      preco: 'R$19,00',
      unidade: 'cartela',
      imagem: '/assets/cartela-ovos-caipira.jpg',
      fornecedor: {
        nome: 'LojaA',
        contato: '(86) 99999-1111',
        localizacao: 'Rua 59, S/N, Bairro Rural'
      }
    }
  ];

  modalAberto = false;
  fornecedorSelecionado: any = null;

  abrirModalFornecedor(fornecedor: any) {
    this.fornecedorSelecionado = fornecedor;
    this.modalAberto = true;
  }

  fecharModal() {
    this.modalAberto = false;
    this.fornecedorSelecionado = null;
  }
}