class PracticeFormPage {
  visitar() {
    cy.visit('https://demoqa.com');
    cy.contains('Forms').click();
    cy.contains('Practice Form').click();
  }

  preencherFormularioAleatorio() {
    cy.get('#firstName').type('Thiago');
    cy.get('#lastName').type('QA');
    cy.get('#userEmail').type(`teste_${Date.now()}@mail.com`);
    cy.get('label[for="gender-radio-1"]').click();
    cy.get('#userNumber').type('11999999999');
    cy.get('#dateOfBirthInput').click();
    cy.get('.react-datepicker__day--015').click();
    cy.get('#subjectsInput').type('Maths{enter}');
    cy.get('label[for="hobbies-checkbox-1"]').click();
    cy.get('#uploadPicture').selectFile('cypress/fixtures/sample_upload.jpg');
    cy.get('#currentAddress').type('Rua da Automação, 123');
    cy.get('#state').click().get('#react-select-3-option-0').click();
    cy.get('#city').click().get('#react-select-4-option-0').click();
  }

  submeter() {
    cy.get('#submit').click({ force: true });
  }

  validarPopup() {
    cy.get('.modal-title').should('contain.text', 'Thanks for submitting the form');
  }

  fecharPopup() {
    //cy.get('#closeLargeModal').click();
    cy.get('#adplus-anchor').then($ad => {
      if ($ad.length) {
        cy.log('Removendo anúncio que bloqueia o modal...');
        $ad.remove(); // Remove o ad do DOM
      }
    });
    cy.get('#closeLargeModal')
      .scrollIntoView()
      .should('be.visible')
      .click();
  }
}

export default new PracticeFormPage();