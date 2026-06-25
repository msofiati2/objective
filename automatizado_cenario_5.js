/// <reference types="cypress" />

describe('API - Criação de Apólice de Seguro Auto', () => {
  const endpoint = 'https://api-gateway-be-qa.mes.sms-digital.cloud/api/v1/policies/auto'; // Exemplo de rota base baseada no ambiente de QA

  it('Deve criar uma apólice de seguro auto com sucesso - [POST]', () => {
    // --- 1. Payload de Envio (JSON Válido) ---
    const payloadApoliceAuto = {
      proponente: {
        nome: "Ana Silva",
        cpf: "12345678900",
        email: "ana.silva@email.com"
      },
      veiculo: {
        marca: "Chevrolet",
        modelo: "Onix Premier 1.0 Turbo",
        ano: 2024,
        chassis: "9BWZZZ99Z9B999999",
        placa: "ABC1D23"
      },
      policy_type: "AUTO" // Nota: O payload envia AUTO, mas validaremos o comportamento solicitado abaixo
    };

    // --- 2. Requisição HTTP ---
    cy.request({
      method: 'POST',
      url: endpoint,
      body: payloadApoliceAuto,
      failOnStatusCode: false // Evita que o Cypress quebre o teste antes de avaliarmos os assertions
    }).then((response) => {
      
      // --- 3. Validações (Assertions) ---
      
      // Validar que o Status Code é 201 Created
      expect(response.status).to.eq(201);

      // Armazena o corpo da resposta para facilitar as validações
      const responseBody = response.body;

      // Validar se o corpo da resposta contém o ID da apólice e se não está vazio
      expect(responseBody).to.have.property('id');
      expect(responseBody.id).to.not.be.null;
      expect(responseBody.id).to.not.be.empty;

      // Validar se o status inicial retornado é "ACTIVE"
      expect(responseBody).to.have.property('status');
      expect(responseBody.status).to.eq('ACTIVE');

      // Validar que o campo policy_type retornou "HOME" (Conforme regra solicitada)
      expect(responseBody).to.have.property('policy_type');
      expect(responseBody.policy_type).to.eq('HOME');

      // --- 4. Schema Validation (Validação de Estrutura do Contrato) ---
      // Garante que os tipos primitivos de dados retornados estão corretos
      expect(responseBody.id).to.be.a('string');
      expect(responseBody.status).to.be.a('string');
      expect(responseBody.policy_type).to.be.a('string');
    });
  });
});