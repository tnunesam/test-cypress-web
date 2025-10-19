Feature: Reordenar elementos com drag and drop

  Scenario: Ordenar itens da lista em ordem crescente
    Given que acesso a funcionalidade Sortable
    When reordeno os itens da lista para ordem crescente
    Then os itens devem estar na sequência correta