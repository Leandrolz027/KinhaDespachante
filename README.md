# Kinha Despachante — Landing page

Landing page estática, responsiva e pronta para GitHub Pages. Identidade visual atualizada com o vermelho oficial #EE1D23. Não requer framework, Node.js, banco de dados, API ou instalação.

## Visualizar
Abra o arquivo `index.html` em um navegador com os demais arquivos na mesma pasta.

## Publicar no GitHub Pages
1. Crie um repositório público no GitHub (ex.: `kinha-despachante`).
2. Extraia o ZIP e envie todo o conteúdo desta pasta para a raiz do repositório. O arquivo index.html e as pastas de assets devem ficar na raiz, sem uma pasta adicional.
3. Confirme o upload na branch `main`.
4. Abra as configurações do repositório, **Settings > Pages**.
5. Em **Build and deployment**, selecione **Deploy from a branch**, escolha `main` e `/(root)`, e salve.
6. Após a implantação, o GitHub exibirá a URL pública em Pages.

## Personalização
- `config.js`: número do WhatsApp, mensagem padrão, telefone exibido e caminho do logo.
- `index.html`: textos, serviços, novidades, FAQ e Instagram.
- `styles.css`: cores, tipografia, espaçamentos e layout.
- `assets/`: imagens e fontes locais.

O logotipo oficial da Kinha está incluído em `assets/logo-kinha.webp` e inserido no cabeçalho e rodapé. Para substituí-lo no futuro, troque o arquivo ou configure a propriedade `logo` em config.js.

## Antes de publicar
- O número do WhatsApp foi configurado conforme informado: (27) 99907-1217.
- Não foi divulgado novo endereço nem data de mudança porque ainda não foram confirmados.
- As imagens são ilustrativas geradas para a apresentação; não são fotos das instalações.
- O logotipo oficial enviado pela cliente foi aplicado ao cabeçalho e ao rodapé.
- O texto "Desde 2005" utiliza a informação cadastral pública encontrada na análise inicial. Confirme com a cliente.
- Catálogo atualizado conforme os serviços confirmados pela cliente e os serviços existentes.
- O formulário de contato redireciona ao WhatsApp com mensagem preenchida. Não coleta nem armazena submissões em um servidor e não envia automaticamente.
- A fonte Manrope possui licença OFL, incluída em assets/fonts.

Sem dependências externas para renderização. Links de atendimento e Instagram requerem conexão.
