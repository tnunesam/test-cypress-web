import { Given, When, Then } from '@badeball/cypress-cucumber-preprocessor';
import ProgressBarPage from '../../pages/ProgressBarPage';

Given('que acesso a funcionalidade Progress Bar', () => {
  ProgressBarPage.visitar();
});

When('inicio a barra de progresso e paro antes dos 25%', () => {
  ProgressBarPage.iniciarEPararAntes25();
});

Then('o valor da barra deve ser menor ou igual a 25%', () => {
  ProgressBarPage.validarMenorOuIgual25();
});

When('reinicio a barra e deixo completar 100%', () => {
  ProgressBarPage.completarEReiniciar();
});

Then('a barra deve ser resetada corretamente', () => {
  ProgressBarPage.validarReset();
});