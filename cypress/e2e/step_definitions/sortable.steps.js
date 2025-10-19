import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import SortablePage from '../../pages/SortablePage';

Given('que acesso a funcionalidade Sortable', () => {
  SortablePage.visitar();
});

When('reordeno os itens da lista para ordem crescente', () => {
  SortablePage.reordenarParaCrescente();
});

Then('os itens devem estar na sequência correta', () => {
  SortablePage.validarOrdemCrescente();
});