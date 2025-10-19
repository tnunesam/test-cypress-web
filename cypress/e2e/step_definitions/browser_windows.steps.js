import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import BrowserWindowsPage from '../../pages/BrowserWindowsPage';

Given('que acesso a funcionalidade Browser Windows', () => {
  BrowserWindowsPage.visitar();
});

When('clico no botão para abrir nova janela', () => {
  BrowserWindowsPage.abrirNovaJanela();
});

Then('vejo a mensagem {string} na nova janela', (mensagem) => {
  BrowserWindowsPage.validarMensagemNovaJanela(mensagem);
});

Then('fecho a janela aberta', () => {
  BrowserWindowsPage.fecharNovaJanela();
});