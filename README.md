# objective
Repository for Objective Technical Interview

Olá!

Esse é o repositório dos arquivos criados para a entrevista técnica com a Objective.

Informações importantes:

Os testes serão criados de acordo com os seguintes cenários:

- Envio de uma apólice para a criação de um seguro de carro (Pessoa Física)
- Edição dessa apólice criada (alteração do modelo do carro e chassi)
- Envio de uma apólice para a criação de um seguro residencial
- Expiração dessa apólice criada

Com base nessas informações, os cenários foram detalhados da seguinte forma:

1. Estrutura dos Testes (Suíte de Testes)
  Para cenários que envolvem o ciclo de vida de uma apólice, os testes serão criados garantindo a independência dos dados ou seguindo um fluxo lógico de estado.

  Pré-requisitos Compartilhados: Cadastro de Clientes (Pessoa Física) e Tabelas de Preços vigentes.
  Abordagem para API: Focar em contratos, códigos de status HTTP, payloads e validações de regras de negócio no banco de dados.
  Abordagem para UI (E2E): Focar na jornada do usuário, preenchimento de campos, mensagens de feedback e transição de telas.

2. Cenários de Teste Automatizados: Frontend (E2E)

  Cenário 1: Fluxo Feliz de Contratação de Seguro Auto (Pessoa Física)
  Objetivo: Garantir que um usuário consegue preencher o formulário e emitir uma apólice de carro com sucesso.
  
    Passos:
    Dado que o usuário está na tela de simulação de seguro auto.
    Quando ele preenche os dados do proponente (PF), os dados do veículo e confirma a proposta.
    Então o sistema deve exibir a tela de sucesso com o número da apólice gerada e o status "Ativa".

  Cenário 2: Edição de Apólice Auto com Validação de Campos
  Objetivo: Validar a alteração do modelo do carro e do chassi diretamente pela interface.

    Passos:
    Dado que o usuário acessa o detalhe de uma apólice de carro ativa.
    Quando ele clica em "Editar", altera o modelo do carro, insere um novo chassi válido e salva.
    Então o sistema deve exibir uma mensagem de "Apólice atualizada com sucesso" e refletir os novos dados na tela de detalhes.

  Cenário 3: Fluxo Feliz de Contratação de Seguro Residencial
  Objetivo: Garantir que um usuário consegue preencher o formulário e emitir uma apólice residencial com sucesso.

    Passos:
    Dado que o usuário está na tela de simulação de seguro residencial.
    Quando ele preenche os dados residenciais e confirma a proposta.
    Então o sistema deve exibir a tela de sucesso com o número da apólice gerada e o status "Ativa". 

  Cenário 4: Expiração da Apólice Residencial
  Objetivo: Garantir que a interface reflete corretamente o estado de uma apólice vencida/expirada.

   Passos:
   Dado que o usuário visualiza a listagem de seguros residenciais.
   Quando uma apólice atinge a data limite de vigência (ou o status é alterado via massa de teste para "Expirada").
   Então o card/linha da apólice deve exibir a tag "Expirada" (em destaque visual, ex: cor vermelha ou cinza) e o botão de "Editar" deve ficar desabilitado. 

3. Cenários de Teste Automatizados: API

  Cenário 1: [POST] Criação de Apólice de Seguro Auto com Sucesso
  Endpoint sugerido: POST /api/v1/policies/auto
  Objetivo: Validar a criação do seguro auto enviando um JSON válido.
  
  Validações (Post-response / Assertions):
    Validar que o Status Code é 201 Created.
    Validar se o corpo da resposta (responseBody) contém o ID da apólice, o status inicial como "ACTIVE" e se a estrutura do JSON segue o contrato (Schema Validation).
    Validar que o campo policy_type retornou "HOME". 

  Cenário 2: [PUT] Edição de Dados do Veículo (Modelo e Chassi)
  Endpoint sugerido: PUT /api/v1/policies/auto/{policyId}
  Objetivo: Atualizar chassi e modelo de uma apólice de carro existente via API.

  Validações (Post-response / Assertions):
    Validar que o Status Code é 200 OK.
    Validar que os campos atualizados no banco/resposta coincidem exatamente com o payload enviado (ex: vehicle.chassis e vehicle.model).
    Cenário negativo embutido no script: Validar que se enviar um chassi com formato inválido, a API retorna 400 Bad Request. 

Cenário 3: [POST] Criação de Apólice Residencial com Sucesso
Endpoint sugerido: POST /api/v1/policies/home
Objetivo: Validar a criação do seguro residencial enviando um JSON válido.

Validações (Post-response / Assertions):
  Validar que o Status Code é 201 Created.
  Validar se o corpo da resposta (responseBody) contém o ID da apólice, o status inicial como "ACTIVE" e se a estrutura do JSON segue o contrato (Schema Validation).
  Validar que o campo policy_type retornou "HOME". 

Cenário 4: [PATCH/POST] Simulação de Expiração de Apólice
Endpoint sugerido: PATCH /api/v1/policies/{policyId}/expire (ou um job/trigger de sistema)
Objetivo: Forçar ou validar a mudança de estado da apólice para expirada.

Validações (Post-response / Assertions):
  Validar que o Status Code é 200 OK (ou 204 No Content).
  Ao fazer um GET /api/v1/policies/{policyId}, validar que o campo status mudou estritamente para "EXPIRED".
  Validar que, uma vez expirada, qualquer tentativa de PUT para editar essa apólice retorna erro 422 Unprocessable Entity (Regra de negócio: apólice expirada não pode ser editada). 

** Arquivo Swagger - swagger.yaml **






  
