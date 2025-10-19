import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import WebTablesPage from '../../pages/WebTablesPage';

Given('que acesso a funcionalidade Web Tables', () => {
  WebTablesPage.visitar();
});

When('crio um novo registro', () => {
  WebTablesPage.criarRegistro();
});

When('edito o registro criado', () => {
  WebTablesPage.editarRegistro();
});

When('deleto o registro criado', () => {
  WebTablesPage.deletarRegistro();
});

Then('não vejo mais o registro na lista', () => {
  WebTablesPage.validarRegistroExcluido();
});

When('crio 12 registros dinamicamente', () => {
  WebTablesPage.criarMultiplosRegistros(12);
});

Then('vejo os 12 registros criados', () => {
  WebTablesPage.validarQuantidadeRegistros(12);
});

When('deleto todos os registros criados', () => {
  WebTablesPage.deletarTodosRegistros();
});

Then('não vejo mais nenhum dos registros criados', () => {
  WebTablesPage.validarTodosRegistrosRemovidos();
});