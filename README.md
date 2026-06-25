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

  
