Feature: Validar funcionamento da Progress Bar no site DemoQA

  Scenario: Interagir com a progress bar
    Given que acesso a funcionalidade Progress Bar
    When inicio a barra de progresso e paro antes dos 25%
    Then o valor da barra deve ser menor ou igual a 25%
    When reinicio a barra e deixo completar 100%
    Then a barra deve ser resetada corretamente