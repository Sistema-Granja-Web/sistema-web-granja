import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { CadastroComponent } from './pages/cadastro/cadastro.component';
import { FornecedoresComponent } from './pages/fornecedores/fornecedores.component';
import { ProdutosComponent } from './pages/produtos/produtos.component';
import { MinhaContaComponent } from './pages/minha-conta/minha-conta.component';
import { MeusProdutosComponent } from './pages/meus-produtos/meus-produtos.component';

export const routes: Routes = [
  { 
    path: 'login', 
    component: LoginComponent 
  },
  { 
    path: 'cadastro', 
    component: CadastroComponent 
  },
  { 
    path: 'fornecedores', 
    component: FornecedoresComponent 
  },
  { 
    path: 'produtos', 
    component: ProdutosComponent 
  },
  { 
    path: 'minha-conta', 
    component: MinhaContaComponent 
  },
  { 
    path: 'meus-produtos', 
    component: MeusProdutosComponent 
  },
  { 
    path: '', 
    redirectTo: 'login', 
    pathMatch: 'full' 
  }
];