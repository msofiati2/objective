/// <reference types="cypress" />

describe('Visualização de Apólice Residencial Expirada', () => {
  
  beforeEach(() => {
    // Visita a URL da listagem de seguros/apólices
    cy.visit('https://front.serverest.dev/');
    
    // [BOA PRÁTICA] Se o seu sistema permitir, você pode interceptar a chamada de API 
    // que busca as apólices e mocar (simular) uma apólice expirada para o teste ser 100% isolado:
    /*
    cy.intercept('GET', '/api/v1/policies/home', {
      fixture: 'apoliceExpirada.json'
    }).as('getApolices');
    cy.visit('https://front.serverest.dev/minhas-apolices');
    cy.wait('@getApolices');
    */
  });

  it('Deve exibir visualmente a apólice como expirada e desabilitar ações de edição', () => {
    // Identifica o card ou a linha da tabela específica da apólice que simulamos/cadastramos
    // Usamos um seletor que represente o container daquela apólice específica
    cy.get('[data-cy="card-apolice-residencial"]')
      .first() // Caso haja mais de uma, foca na primeira para o exemplo
      .within(() => {
        
        // --- 1. Validação da Tag Visual (Então...) ---
        // Garante que a tag de status exibe o texto correto
        cy.get('[data-cy="tag-status-apolice"]')
          .should('be.visible')
          .and('have.text', 'Expirada');

        // [Opcional] Validação visual por CSS: Garante que a cor de fundo (background-color) ou do texto reflete o alerta
        // Exemplo: validando se a cor é vermelha (RGB) ou se possui a classe CSS de alerta
        cy.get('[data-cy="tag-status-apolice"]')
          .should('have.css', 'background-color', 'rgb(220, 53, 69)') // Cor vermelha comum (Bootstrap danger)
          // Ou apenas validar a classe: .should('have.class', 'status-danger')
          .and('have.css', 'color', 'rgb(255, 255, 255)'); // Texto branco

        // --- 2. Validação dos Controles de Ação (Então...) ---
        // Garante que o botão de "Editar" está desabilitado para o usuário
        cy.get('[data-cy="btn-editar-apolice"]')
          .should('be.disabled');
          
        // Dica: Se o seu botão for apenas uma tag <a> ou um elemento estilizado que não aceita o atributo "disabled",
        // você pode validar se ele possui uma classe que impeça o clique ou se tem o atributo aria-disabled:
        // cy.get('[data-cy="btn-editar-apolice"]').should('have.class', 'disabled');
      });
  });
});