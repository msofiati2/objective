/// <reference types="cypress" />

describe('Contratação de Seguro Residencial - Fluxo Feliz', () => {
  
  beforeEach(() => {
    // Visita a URL base do sistema
    cy.visit('https://front.serverest.dev/');
    
    // Simulação: Navegando até a seção de Seguro Residencial
    // cy.get('[data-cy="menu-seguros"]').click();
    // cy.get('[data-cy="link-seguro-residencial"]').click();
  });

  it('Deve emitir uma apólice residencial com sucesso', () => {
    // --- 1. Dados do Imóvel ---
    cy.get('[data-cy="input-cep-imovel"]').type('01310-100');
    
    // Simulação de preenchimento automático de endereço via CEP ou inserção manual
    cy.get('[data-cy="input-numero-imovel"]').type('1500');
    cy.get('[data-cy="input-complemento-imovel"]').type('Apto 42');
    
    // Seleção do tipo de residência (Casa, Apartamento, etc.)
    cy.get('[data-cy="radio-tipo-apartamento"]').check();

    // --- 2. Coberturas Adicionais ---
    // Selecionando coberturas comuns para seguro residencial
    cy.get('[data-cy="checkbox-cobertura-incendio"]').check();
    cy.get('[data-cy="checkbox-cobertura-roubo"]').check();

    // --- 3. Confirmação da Proposta ---
    cy.get('[data-cy="btn-calcular-seguro"]').click();
    
    // Aceite dos termos e fechamento
    cy.get('[data-cy="checkbox-termos-uso"]').check();
    cy.get('[data-cy="btn-finalizar-contratacao"]').click();

    // --- 4. Validação do Resultado (Então...) ---
    // Garante o redirecionamento para a página de recibo/sucesso
    cy.url().should('include', '/sucesso-residencial');

    // Valida o feedback de sucesso na interface
    cy.get('[data-cy="alerta-sucesso"]')
      .should('be.visible')
      .and('contain.text', 'Seguro Residencial contratado com sucesso');

    // Valida que o status da nova apólice residencial é "Ativa"
    cy.get('[data-cy="status-apolice-residencial"]')
      .should('be.visible')
      .and('have.text', 'Ativa');

    // Garante que o número da apólice gerada está visível na tela
    cy.get('[data-cy="codigo-apolice-gerado"]')
      .should('be.visible')
      .invoke('text')
      .should('not.be.empty');
  });
});