Feature: Validação de nova janela no site DemoQA

  Scenario: Abrir nova janela e validar conteúdo da página
    Given que acesso a funcionalidade Browser Windows
    When clico no botão para abrir nova janela
    Then vejo a mensagem "This is a sample page" na nova janela
    And fecho a janela aberta