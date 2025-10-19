class WebTablesPage {
  visitar() {
    cy.visit('https://demoqa.com');
    cy.contains('Elements').click();
    cy.contains('Web Tables').click();
  }

  criarRegistro() {
    cy.get('#addNewRecordButton').click();
    cy.get('#firstName').type('Novo');
    cy.get('#lastName').type('Registro');
    cy.get('#userEmail').type(`reg_${Date.now()}@mail.com`);
    cy.get('#age').type('30');
    cy.get('#salary').type('5000');
    cy.get('#department').type('QA');
    cy.get('#submit').click();
  }

  editarRegistro() {
    cy.get('.action-buttons span[title="Edit"]').last().click();
    cy.get('#department').clear().type('QA Editado');
    cy.get('#submit').click();
  }

  deletarRegistro() {
    cy.get('.action-buttons span[title="Delete"]').last().click();
  }

  validarRegistroExcluido() {
    cy.get('.rt-tbody').should('not.contain.text', 'Novo');
  }

  criarMultiplosRegistros(qtd) {
    for (let i = 0; i < qtd; i++) {
      this.criarRegistro();
    }
  }

  validarQuantidadeRegistros(qtd) {
    cy.get('.rt-tbody .rt-tr-group').should('have.length.at.least', qtd);
  }

  deletarTodosRegistros() {
    cy.get('.action-buttons span[title="Delete"]').each($btn => {
      cy.wrap($btn).click();
    });
  }

  validarTodosRegistrosRemovidos() {
    cy.get('.rt-tbody .rt-tr-group').should('have.length', 0);
  }
}

export default new WebTablesPage();