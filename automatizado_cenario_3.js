/// <reference types="cypress" />

describe('API - Criação de Apólice de Seguro Residencial', () => {
  const endpoint = 'https://api-gateway-be-qa.mes.sms-digital.cloud/api/v1/policies/home';

  it('Deve criar uma apólice de seguro residencial com sucesso - [POST]', () => {
    // --- 1. Payload de Envio (JSON Válido para Residencial) ---
    const payloadApoliceResidencial = {
      imovel: {
        cep: "01310-100",
        numero: "1500",
        complemento: "Apto 42",
        tipo: "APARTAMENTO"
      },
      coberturas: [
        "INCENDIO",
        "ROUBO"
      ],
      policy_type: "HOME"
    };

    // --- 2. Requisição HTTP ---
    cy.request({
      method: 'POST',
      url: endpoint,
      body: payloadApoliceResidencial,
      failOnStatusCode: false
    }).then((response) => {
      
      // --- 3. Validações (Assertions) ---
      
      // Validar que o Status Code é 201 Created
      expect(response.status).to.eq(201);

      const responseBody = response.body;

      // Validar se o corpo da resposta contém o ID da apólice gerada e não está nulo/vazio
      expect(responseBody).to.have.property('id');
      expect(responseBody.id).to.not.be.null;
      expect(responseBody.id).to.not.be.empty;

      // Validar se o status inicial retornado é "ACTIVE"
      expect(responseBody).to.have.property('status');
      expect(responseBody.status).to.eq('ACTIVE');

      // Validar que o campo policy_type retornou "HOME"
      expect(responseBody).to.have.property('policy_type');
      expect(responseBody.policy_type).to.eq('HOME');

      // --- 4. Schema Validation Básica (Tipagem de Dados) ---
      expect(responseBody.id).to.be.a('string');
      expect(responseBody.status).to.be.a('string');
      expect(responseBody.policy_type).to.be.a('string');
      
      // Validar que o array de coberturas retornou preenchido
      if (responseBody.coberturas) {
        expect(responseBody.coberturas).to.be.an('array');
        expect(responseBody.coberturas).to.include('INCENDIO');
      }
    });
  });
});