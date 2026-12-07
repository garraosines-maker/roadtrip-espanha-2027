# Road Trip Espanha 2027

Página pública da viagem em família a Espanha (15 a 20 de janeiro de 2027): roteiro com fotos, orçamento por família, checklists e confirmação de presença com caravanas.

Site estático (GitHub Pages). As confirmações ficam numa folha Google, ligada por um Google Apps Script (`apps-script/Code.gs`).

## Ligar as confirmações

1. Cria uma folha Google nova (sheets.new).
2. Menu **Extensões > Apps Script**. Apaga o código que lá estiver e cola o conteúdo de `apps-script/Code.gs`. Grava.
3. **Implementar > Nova implementação > Tipo: Aplicação Web**. Executar como: **Eu**. Quem tem acesso: **Qualquer pessoa**. Autoriza quando pedir.
4. Copia o endereço da aplicação web (termina em `/exec`) e coloca-o em `SCRIPT_URL` no ficheiro `config.js`.
5. Opcional: em `WHATSAPP`, coloca o teu número (só dígitos, com indicativo) para o botão de WhatsApp enviar para ti.

## Fotos

Ficam em `img/`. A foto do Aqueduto (`aqueduto-2.jpg`) tem marca de água da Alamy: trocar por uma foto livre antes de divulgar.
