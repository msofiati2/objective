/// <reference types="cypress" />

describe('API - Ciclo de Vida e Expiração de Apólice', () => {
  // Definindo o ID da apólice que será usada no fluxo
  const policyId = 'AP-HOME-2026-VNC';
  const baseUrl = `https://api-gateway-be-qa.mes.sms-digital.cloud/api/v1/policies`;

  it('Deve expirar a apólice com sucesso e bloquear edições posteriores', () => {
    
    // --- STEP 1: Forçar a expiração da apólice [PATCH] ---
    cy.request({
      method: 'PATCH',
      url: `${baseUrl}/${policyId}/expire`,
      failOnStatusCode: false
    }).then((responsePatch) => {
      // Validar que o Status Code é 200 OK ou 204 No Content
      expect(responsePatch.status).to.be.oneOf([200, 204]);

      // --- STEP 2: Consultar a apólice para validar o novo status [GET] ---
      cy.request({
        method: 'GET',
        url: `${baseUrl}/${policyId}`,
        failOnStatusCode: false
      }).then((responseGet) => {
        expect(responseGet.status).to.eq(200);
        
        // Validar que o campo status mudou estritamente para "EXPIRED"
        expect(responseGet.body).to.have.property('status');
        expect(responseGet.body.status).to.eq('EXPIRED');

        // --- STEP 3: Tentar editar a apólice expirada e validar o bloqueio [PUT] ---
        const payloadTentativaEdicao = {
          imovel: {
            complemento: "Apto Novo (Tentativa de Fraude)"
          }
        };

        cy.request({
          method: 'PUT',
          url: `${baseUrl}/auto/${policyId}`, // ou a rota correta de update para home/auto
          body: payloadTentativaEdicao,
          failOnStatusCode: false // Essencial aqui para capturar o erro 422 sem quebrar o teste
        }).then((responsePut) => {
          // Validar que a API retorna o erro de regra de negócio: 422 Unprocessable Entity
          expect(responsePut.status).to.eq(422);
          
          // Opcional: Validar se a API retorna uma mensagem clara sobre a regra de negócio
          if (responsePut.body.message) {
            expect(responsePut.body.message).to.be.a('string');
            // ex: expect(responsePut.body.message).to.contain('não pode ser editada');
          }
        });
      });
    });
  });
});