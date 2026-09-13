import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MenuLateralComponent } from '../../components/menu-lateral/menu-lateral.component';

@Component({
  selector: 'app-meus-produtos',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MenuLateralComponent],
  templateUrl: './meus-produtos.component.html',
  styleUrl: './meus-produtos.component.scss'
})
export class MeusProdutosComponent {
  
  meusProdutos = [
    { id: 1, nome: 'Ovos Brancos', lote: 'Lote 01', preco: 'R$ 15,00', unidade: 'Cartela' },
    { id: 2, nome: 'Ovos Caipira', lote: 'Lote 02', preco: 'R$ 19,00', unidade: 'Cartela' }
  ];

  produtoForm: FormGroup;
  modalAberto = false;
  modoEdicao = false;
  produtoEditandoId: number | null = null;

  constructor(private fb: FormBuilder) {
    this.produtoForm = this.fb.group({
      nome: ['', Validators.required],
      lote: ['', Validators.required],
      preco: ['', Validators.required],
      unidade: ['', Validators.required]
    });
  }

  abrirModalNovo() {
    this.modoEdicao = false;
    this.produtoEditandoId = null;
    this.produtoForm.reset();
    this.modalAberto = true;
  }

  editarProduto(produto: any) {
    this.modoEdicao = true;
    this.produtoEditandoId = produto.id;
    
    // Preenche o formulário com os dados do produto clicado
    this.produtoForm.patchValue({
      nome: produto.nome,
      lote: produto.lote,
      preco: produto.preco,
      unidade: produto.unidade
    });
    
    this.modalAberto = true;
  }

  fecharModal() {
    this.modalAberto = false;
    this.produtoForm.reset();
  }

  salvarProduto() {
    if (this.produtoForm.valid) {
      const dadosForm = this.produtoForm.value;

      if (this.modoEdicao && this.produtoEditandoId !== null) {
        const index = this.meusProdutos.findIndex(p => p.id === this.produtoEditandoId);
        if (index !== -1) {
          this.meusProdutos[index] = { id: this.produtoEditandoId, ...dadosForm };
        }
      } else {
        const novoId = this.meusProdutos.length > 0 ? Math.max(...this.meusProdutos.map(p => p.id)) + 1 : 1;
        this.meusProdutos.push({ id: novoId, ...dadosForm });
      }

      this.fecharModal();
    }
  }

  excluirProduto(id: number) {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
      this.meusProdutos = this.meusProdutos.filter(p => p.id !== id);
    }
  }
}