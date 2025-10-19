class BrowserWindowsPage {
  visitar() {
    cy.visit('https://demoqa.com');
    cy.contains('Alerts, Frame & Windows').click();
    cy.contains('Browser Windows').click();
  }

  abrirNovaJanela() {
    cy.window().then(win => cy.stub(win, 'open').as('popup'));
    cy.get('#windowButton').click();
  }

  validarMensagemNovaJanela(mensagem) {
    cy.window().then(win => {
      const novaJanela = win.open.getCall(0).returnValue;
      if (novaJanela && novaJanela.document) {
        const bodyText = novaJanela.document.body.innerText;
        expect(bodyText).to.include(mensagem);
      }
    });
  }

}

export default new BrowserWindowsPage();