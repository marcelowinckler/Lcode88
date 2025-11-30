# 🔍 HTML Scraper SaaS

Um SaaS simples e eficiente para extrair o código HTML completo de qualquer site.

## ✨ Funcionalidades

- 📥 Extrair HTML completo de qualquer URL
- 📋 Copiar HTML para área de transferência com um clique
- 💾 Fazer download do HTML extraído
- 🎨 Interface moderna e responsiva
- ⚡ Rápido e fácil de usar

## 🚀 Como Usar

### Instalação

1. Clone o repositório ou baixe os arquivos

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor:
```bash
npm start
```

4. Abra seu navegador em:
```
http://localhost:3000
```

### Usando a Aplicação

1. Digite a URL do site que deseja extrair o HTML
2. Clique em "Extrair HTML"
3. Aguarde o processamento
4. Use os botões para:
   - **Copiar HTML**: Copia o código para a área de transferência
   - **Download HTML**: Baixa um arquivo .html com o código

## 🛠️ Tecnologias

- **Backend**: Node.js + Express
- **Frontend**: HTML5, CSS3, JavaScript vanilla
- **Dependências**:
  - express: Framework web
  - cors: Habilitar CORS
  - node-fetch: Fazer requisições HTTP

## 📁 Estrutura do Projeto

```
html-scraper-saas/
├── server.js           # Servidor backend
├── package.json        # Dependências e scripts
├── public/
│   ├── index.html     # Página principal
│   ├── styles.css     # Estilos
│   └── app.js         # Lógica do frontend
└── README.md          # Este arquivo
```

## 🔒 Considerações de Segurança

- O sistema valida URLs antes de fazer requisições
- Use com responsabilidade e respeite os termos de serviço dos sites
- Ideal para desenvolvimento e aprendizado

## 📝 Licença

MIT

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## ⚠️ Avisos

- Alguns sites podem bloquear scraping
- Respeite os robots.txt e termos de serviço dos sites
- Use apenas para fins educacionais e legítimos
