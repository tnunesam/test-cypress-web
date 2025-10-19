Feature: Preenchimento do formulário Practice Form

  @teste1
  Scenario: Preencher e submeter o formulário com dados válidos
    Given que acesso o formulário de prática
    When preencho todos os campos obrigatórios com dados válidos
    And submeto o formulário
    Then vejo um popup de sucesso com os dados enviados
    And fecho o popup