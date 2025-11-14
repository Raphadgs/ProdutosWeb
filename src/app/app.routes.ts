import { Routes } from '@angular/router';
import { CadastrarProdutos } from './cadastrar-produtos/cadastrar-produtos';
import { ConsultarProdutos } from './consultar-produtos/consultar-produtos';
import { EditarProdutos } from './editar-produtos/editar-produtos';

//Mapeamento de rotas da aplicação
export const routes: Routes = [
    {
        path: 'cadastrar-produtos', //rota para cadastrar produtos
        component: CadastrarProdutos //componente associado à rota
    },
    {
        path: 'consultar-produtos', //rota 
        component: ConsultarProdutos //componente associado à rota
    },
    {
        path: 'editar-produtos', //rota
        component: EditarProdutos //componente associado à rota}
    },
    {
        path: '', //rota padrão
        redirectTo: 'consultar-produtos', //redireciona para consultar-produtos
        pathMatch: 'full' //corresponde ao caminho completo
    }
];
