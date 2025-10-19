Feature: Gerenciar registros na tabela

  Scenario: Criar, editar e deletar um registro
    Given que acesso a funcionalidade Web Tables
    When crio um novo registro
    And edito o registro criado
    And deleto o registro criado
    Then não vejo mais o registro na lista

  Scenario: Criar e deletar múltiplos registros dinamicamente
    Given que acesso a funcionalidade Web Tables
    When crio 12 registros dinamicamente
    Then vejo os 12 registros criados
    When deleto todos os registros criados
    Then não vejo mais nenhum dos registros criados