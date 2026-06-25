/// <reference types="cypress" />

describe('Edição de Apólice Auto - Alteração de Modelo e Chassi', () => {
  
  beforeEach(() => {
    // Visita a página de login ou vai direto para a listagem/detalhes da apólice
    cy.visit('https://front.serverest.dev/');
    
    // Simulação: Acessando diretamente o detalhe de uma apólice ativa existente
    // Em um cenário real, você pode passar o ID de uma apólice criada previamente via API/Banco
    // cy.visit('https://front.serverest.dev/apolices/auto/123456');
  });

  it('Deve alterar o modelo do carro e o chassi com sucesso', () => {
    // --- 1. Acessar o modo de edição ---
    // Garante que a apólice visualizada está ativa antes de editar
    cy.get('[data-cy="status-apolice"]').should('have.text', 'Ativa');
    
    // Clica no botão para habilitar a edição dos campos
    cy.get('[data-cy="btn-editar-apolice"]').click();

    // --- 2. Alterar os campos (Modelo e Chassi) ---
    // Limpa o modelo antigo e digita o novo
    cy.get('[data-cy="input-modelo-veiculo"]')
      .clear()
      .type('Corolla Cross XRE 2.0');

    // Limpa o chassi antigo e digita o novo chassi válido
    cy.get('[data-cy="input-chassi-veiculo"]')
      .clear()
      .type('9BWZZZ99Z9B111111');

    // --- 3. Salvar as alterações ---
    cy.get('[data-cy="btn-salvar-alteracoes"]').click();

    // --- 4. Validação do Resultado (Então...) ---
    // Valida o toast/alerta de sucesso na tela
    cy.get('[data-cy="toast-mensagem-sucesso"]')
      .should('be.visible')
      .and('contain.text', 'Apólice atualizada com sucesso');

    // Garante que o sistema saiu do modo de edição (ex: os inputs voltaram a ser read-only ou mudaram para labels)
    cy.get('[data-cy="input-modelo-veiculo"]').should('be.disabled');

    // Valida se os novos dados estão refletidos corretamente na tela de detalhes
    cy.get('[data-cy="input-modelo-veiculo"]').should('have.value', 'Corolla Cross XRE 2.0');
    cy.get('[data-cy="input-chassi-veiculo"]').should('have.value', '9BWZZZ99Z9B111111');
  });
});