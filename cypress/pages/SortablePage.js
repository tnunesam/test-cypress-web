import '@4tw/cypress-drag-drop';

class SortablePage {
  visitar() {
    cy.visit('https://demoqa.com');
    cy.contains('Interactions').click();

    // Garante que não há propagandas bloqueando
    cy.get('body').then(($body) => {
      if ($body.find('#close-fixedban').length) {
        cy.get('#close-fixedban').click({ force: true });
      }
    });

    cy.contains('Sortable').click();
    cy.get('#demo-tab-list', { timeout: 5000 }).should('be.visible').click();
  }

  // reordenarParaCrescente() {
  //   const ordemDesejada = ['One', 'Two', 'Three', 'Four', 'Five', 'Six'];

  //   ordemDesejada.forEach((texto, indexDestino) => {
  //     cy.get('#demo-tabpane-list .list-group-item')
  //       .contains(texto)
  //       .scrollIntoView()
  //       .should('be.visible')
  //       .then($el => {
  //         const destino = `#demo-tabpane-list .list-group-item:nth-child(${indexDestino + 1})`;
  //         cy.get(destino)
  //           .scrollIntoView()
  //           .should('exist')
  //           .then($dest => {
  //             cy.wrap($el).drag($dest, { force: true }); // Força o drag
  //           });
  //       });
  //     cy.wait(1500); // dá tempo do DOM processar
  //   });

  //   cy.wait(1000); // Espera final para atualização da lista
  // }

  reordenarParaCrescente() {
    const ordemEsperada = ['One', 'Two', 'Three', 'Four', 'Five', 'Six'];

    cy.get('#demo-tabpane-list .list-group-item').then($items => {
      const textosAtuais = [...$items].map(el => el.innerText.trim());

      ordemEsperada.forEach((textoEsperado, indexDestino) => {
        const indexAtual = textosAtuais.indexOf(textoEsperado);

        // Só faz o drag se não estiver na posição correta
        if (indexAtual !== indexDestino) {
          const seletorOrigem = `#demo-tabpane-list .list-group-item:nth-child(${indexAtual + 1})`;
          const seletorDestino = `#demo-tabpane-list .list-group-item:nth-child(${indexDestino + 1})`;

          cy.get(seletorOrigem).should('be.visible');
          cy.get(seletorDestino).should('be.visible');

          cy.get(seletorOrigem).drag(seletorDestino, { force: true });
        }
      });
    });

    cy.wait(1500); // opcional: ajuda visualmente
  }

  validarOrdemCrescente() {
    const ordemEsperada = ['One', 'Two', 'Three', 'Four', 'Five', 'Six'];
    cy.get('#demo-tabpane-list .list-group-item').each(($el, index) => {
      cy.wrap($el).should('have.text', ordemEsperada[index]);
    });
  }
}

export default new SortablePage();
