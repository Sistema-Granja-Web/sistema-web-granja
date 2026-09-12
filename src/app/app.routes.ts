import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { CadastroComponent } from './pages/cadastro/cadastro.component';
import { FornecedoresComponent } from './pages/fornecedores/fornecedores.component';
import { ProdutosComponent } from './pages/produtos/produtos.component';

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
    path: '', 
    redirectTo: 'login', 
    pathMatch: 'full' 
  }
];