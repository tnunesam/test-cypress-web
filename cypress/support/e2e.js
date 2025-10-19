import '@4tw/cypress-drag-drop';
Cypress.on('uncaught:exception', (err, runnable) => {
    // Ignora erros cross-origin do site externo
    if (err.message.includes('Script error')) {
        return false;
    }
});

Cypress.on('uncaught:exception', (err, runnable) => {
    // Suprime erros da aplicação demoqa.com
    return false;
});