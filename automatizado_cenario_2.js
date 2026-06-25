/// <reference types="cypress" />

describe('API - Edição de Apólice de Seguro Auto', () => {
  // Definindo o ID da apólice que será editada (pode ser mockado ou dinâmico)
  const policyId = 'AP-AUTO-2026-XF9';
  const endpoint = `https://api-gateway-be-qa.mes.sms-digital.cloud/api/v1/policies/auto/${policyId}`;

  // --- CENÁRIO POSITIVO ---
  it('Deve atualizar o modelo e o chassi do veículo com sucesso - [PUT]', () => {
    const payloadAtualizacaoSucesso = {
      vehicle: {
        model: 'Corolla Cross XRE 2.0',
        chassis: '9BWZZZ99Z9B111111'
      }
    };

    cy.request({
      method: 'PUT',
      url: endpoint,
      body: payloadAtualizacaoSucesso,
      failOnStatusCode: false
    }).then((response) => {
      // Validar que o Status Code é 200 OK
      expect(response.status).to.eq(200);

      const responseBody = response.body;

      // Validar que os campos da resposta coincidem exatamente com o payload enviado
      expect(responseBody.vehicle.model).to.eq(payloadAtualizacaoSucesso.vehicle.model);
      expect(responseBody.vehicle.chassis).to.eq(payloadAtualizacaoSucesso.vehicle.chassis);
    });
  });

  // --- CENÁRIO NEGATIVO EMBUTIDO ---
  it('Deve retornar erro 400 Bad Request ao enviar um chassi com formato inválido - [PUT]', () => {
    const payloadChassisInvalido = {
      vehicle: {
        model: 'Corolla Cross XRE 2.0',
        chassis: 'CHASSI-INVALIDO' // Formato fora do padrão esperado de regras de negócio
      }
    };

    cy.request({
      method: 'PUT',
      url: endpoint,
      body: payloadChassisInvalido,
      failOnStatusCode: false // Fundamental aqui para o Cypress não reprovar o teste ao ver o 400
    }).then((response) => {
      // Validar que a API barrou a requisição com 400 Bad Request
      expect(response.status).to.eq(400);

      // Boa prática: Validar se a API retorna uma mensagem explicativa do erro amigável
      if (response.body.message) {
        expect(response.body.message).to.be.a('string');
        // ex: expect(response.body.message).to.contain('Formato do chassi inválido');
      }
    });
  });
});