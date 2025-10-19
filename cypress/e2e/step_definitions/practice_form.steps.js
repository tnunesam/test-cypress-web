import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import PracticeFormPage from '../../pages/PracticeFormPage';

Given('que acesso o formulário de prática', () => {
  PracticeFormPage.visitar();
});

When('preencho todos os campos obrigatórios com dados válidos', () => {
  PracticeFormPage.preencherFormularioAleatorio();
});

When('submeto o formulário', () => {
  PracticeFormPage.submeter();
});

Then('vejo um popup de sucesso com os dados enviados', () => {
  PracticeFormPage.validarPopup();
});

Then('fecho o popup', () => {
  PracticeFormPage.fecharPopup();
});