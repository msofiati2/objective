/// <reference types="cypress" />

describe('Contratação de Seguro Auto - Pessoa Física', () => {
  
  beforeEach(() => {
    // Visita a URL base configurada ou o link direto da aplicação
    cy.visit('https://front.serverest.dev/');
    
    // Simulação: Navegando até a seção de Seguro Auto (adaptar para o seu menu real)
    // cy.get('[data-cy="menu-seguros"]').click();
    // cy.get('[data-cy="link-seguro-auto"]').click();
  });

  it('Deve emitir uma apólice de carro com sucesso (Fluxo Feliz)', () => {
    // --- 1. Dados do Proponente (Pessoa Física) ---
    cy.get('[data-cy="input-nome-proponente"]').type('Ana Silva');
    cy.get('[data-cy="input-cpf-proponente"]').type('123.456.789-00');
    cy.get('[data-cy="input-email-proponente"]').type('ana.silva@email.com');
    
    // --- 2. Dados do Veículo ---
    cy.get('[data-cy="select-marca-veiculo"]').select('Chevrolet');
    cy.get('[data-cy="input-modelo-veiculo"]').type('Onix Premier 1.0 Turbo');
    cy.get('[data-cy="input-ano-veiculo"]').type('2024');
    cy.get('[data-cy="input-chassi-veiculo"]').type('9BWZZZ99Z9B999999');
    cy.get('[data-cy="input-placa-veiculo"]').type('ABC1D23');

    // --- 3. Confirmação da Proposta ---
    cy.get('[data-cy="btn-calcular-simulacao"]').click();
    
    // Se houver uma tela intermediária de revisão de valores antes de emitir:
    cy.get('[data-cy="checkbox-termos-contrato"]').check();
    cy.get('[data-cy="btn-confirmar-proposta"]').click();

    // --- 4. Validação do Resultado (Então...) ---
    // Garante que a URL mudou para a tela de sucesso ou confirmação
    cy.url().should('include', '/confirmacao-apolice');

    // Valida a mensagem de sucesso na tela
    cy.get('[data-cy="mensagem-sucesso"]')
      .should('be.visible')
      .and('contain.text', 'Apólice emitida com sucesso');

    // Valida se o status exibido em tela é "Ativa"
    cy.get('[data-cy="status-apolice"]')
      .should('be.visible')
      .and('have.text', 'Ativa');

    // Valida que um número de apólice foi gerado e não está vazio
    cy.get('[data-cy="numero-apolice"]')
      .should('be.visible')
      .invoke('text')
      .should('not.be.empty');
  });
});