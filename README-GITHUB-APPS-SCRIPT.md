# EcoTonel - Site GitHub Pages + Google Apps Script

Projeto completo da EcoTonel com páginas públicas, agenda sincronizada, calculadora, painel administrativo protegido por senha e módulo de rotas/combustível gravado no Google Sheets.

## Arquivos principais

- `index.html` - página inicial.
- `como-funciona.html` - explicação do serviço.
- `materiais.html` - materiais aceitos e recusados.
- `calculadora.html` - estimativa de tonéis e valor.
- `agenda.html` - calendário de disponibilidade e formulário de reserva.
- `areas.html` - áreas atendidas.
- `faq.html` - dúvidas frequentes.
- `politica.html` - política de privacidade.
- `termos.html` - termos de uso.
- `admin.html` - painel administrativo.
- `styles.css` - identidade visual, responsividade e layout.
- `script.js` - funções públicas do site.
- `admin.js` - painel administrativo, reservas, pacotes, materiais e rotas.
- `app-config.js` - configuração da URL do Apps Script.
- `apps-script/Code.gs` - backend para Google Sheets.

## O que foi adicionado no admin

A aba **Rotas e combustível** foi integrada ao painel administrativo com:

- Ponto de partida padrão da EcoTonel.
- Consumo médio em km/L.
- Preço da gasolina por litro.
- Margem operacional.
- Taxa mínima.
- Cálculo por bairro/localidade.
- KM total por viagem.
- Litros estimados.
- Custo de combustível.
- Taxa sugerida.
- Cadastro, edição e exclusão de bairros.
- Base inicial com 61 bairros/localidades de Camboriú, Balneário Camboriú e Itajaí.
- Exportação CSV.
- Salvamento no Google Sheets via Apps Script.

## Como subir no GitHub Pages

1. Extraia o ZIP.
2. Envie todos os arquivos da pasta para um repositório GitHub.
3. No GitHub, acesse **Settings > Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/root`.
6. Salve e aguarde a URL ser gerada.

## Como configurar o Google Sheets + Apps Script

1. Crie uma planilha nova no Google Sheets.
2. Vá em **Extensões > Apps Script**.
3. Apague o conteúdo padrão.
4. Copie todo o conteúdo do arquivo `apps-script/Code.gs`.
5. Cole no Apps Script e salve.
6. Clique em **Implantar > Nova implantação**.
7. Tipo: **App da Web**.
8. Executar como: **Você**.
9. Quem pode acessar: **Qualquer pessoa**.
10. Clique em **Implantar**.
11. Autorize a aplicação.
12. Copie a URL terminada em `/exec`.
13. Abra o arquivo `app-config.js` e cole a URL em `APPS_SCRIPT_URL`.

## Senha inicial do admin

Senha inicial:

```txt
EcoTonel2025!
```

Depois de entrar no painel, altere a senha em **Configurações**.

## Segurança aplicada

- O painel usa senha com hash SHA-256 no Apps Script.
- O login gera token administrativo temporário.
- Ações administrativas exigem token válido.
- O frontend não grava senha nem dados sensíveis em código aberto.
- Formulário público possui honeypot antispam.
- O endpoint valida token público do site.
- O painel Admin não fica exposto no rodapé público.

Importante: GitHub Pages é hospedagem estática. A segurança real das operações administrativas fica no Apps Script, não no HTML. Mantenha a senha forte e altere a senha padrão após a primeira configuração.

## Teste rápido

1. Abra `index.html` localmente para ver o layout.
2. Configure `app-config.js` com a URL do Apps Script.
3. Acesse `agenda.html` e faça uma reserva de teste.
4. Acesse `admin.html`, faça login e confira a reserva.
5. Abra a aba **Rotas e combustível** e teste um cálculo.
6. Edite uma rota, salve e confira se a aba `routes` foi criada/atualizada no Google Sheets.


## Configuração já aplicada

Este pacote já está configurado para sincronizar com o Apps Script informado:

- Código de implantação: `AKfycbwWy2ilM229iAz9IOn5IlNt9GfG9Hyufi50MyIOkBPixi5XVAIeI2aO8E3WD7lZk5JbUQ`
- URL do App da Web: `https://script.google.com/macros/s/AKfycbwWy2ilM229iAz9IOn5IlNt9GfG9Hyufi50MyIOkBPixi5XVAIeI2aO8E3WD7lZk5JbUQ/exec`

Antes de usar em produção, confirme no Apps Script se o Web App está publicado com:

- Executar como: **você**
- Quem pode acessar: **qualquer pessoa**

Depois execute a função `ensureDatabase` uma vez no editor do Apps Script para criar/validar as abas da planilha.
