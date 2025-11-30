# 🔍 HTML Scraper SaaS

Um SaaS simples e eficiente para extrair o código HTML completo de qualquer site, desenvolvido com Python e Flask.

## ✨ Funcionalidades

- 📥 Extrair HTML completo de qualquer URL
- 📋 Copiar HTML para área de transferência com um clique
- 💾 Fazer download do HTML extraído
- 🎨 Interface moderna e responsiva
- ⚡ Rápido e fácil de usar
- 🐍 Backend robusto em Python

## 🚀 Como Rodar

### Pré-requisitos

- Python 3.8 ou superior instalado
- pip (gerenciador de pacotes Python)

### Instalação

1. Clone o repositório ou baixe os arquivos

2. Crie um ambiente virtual (recomendado):
```bash
python -m venv venv
```

3. Ative o ambiente virtual:

**Linux/Mac:**
```bash
source venv/bin/activate
```

**Windows:**
```bash
venv\Scripts\activate
```

4. Instale as dependências:
```bash
pip install -r requirements.txt
```

### Executar a Aplicação

1. Inicie o servidor Flask:
```bash
python app.py
```

2. Abra seu navegador em:
```
http://localhost:5000
```

### Usando a Aplicação

1. Digite a URL do site que deseja extrair o HTML
2. Clique em "Extrair HTML"
3. Aguarde o processamento
4. Use os botões para:
   - **Copiar HTML**: Copia o código para a área de transferência
   - **Download HTML**: Baixa um arquivo .html com o código

## 🛠️ Tecnologias

- **Backend**: Python 3 + Flask
- **Frontend**: HTML5, CSS3, JavaScript vanilla
- **Bibliotecas Python**:
  - Flask: Framework web minimalista
  - Requests: Biblioteca para fazer requisições HTTP

## 📁 Estrutura do Projeto

```
html-scraper-saas/
├── app.py              # Aplicação Flask (backend)
├── requirements.txt    # Dependências Python
├── .gitignore         # Arquivos ignorados pelo git
├── README.md          # Este arquivo
└── public/
    ├── index.html     # Página principal
    ├── styles.css     # Estilos CSS
    └── app.js         # Lógica JavaScript do frontend
```

## 🔧 Desenvolvimento

### Modo Debug

O servidor já está configurado para rodar em modo debug. Para desabilitar, edite `app.py`:

```python
app.run(host='0.0.0.0', port=port, debug=False)
```

### Variáveis de Ambiente

Você pode definir a porta através da variável de ambiente `PORT`:

```bash
PORT=8080 python app.py
```

## 🔒 Considerações de Segurança

- O sistema valida URLs antes de fazer requisições
- Timeout de 10 segundos para evitar travamentos
- Use com responsabilidade e respeite os termos de serviço dos sites
- Ideal para desenvolvimento e aprendizado

## 📝 Licença

MIT

## 🤝 Contribuições

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues e pull requests.

## ⚠️ Avisos

- Alguns sites podem bloquear scraping ou retornar conteúdo diferente
- Respeite os robots.txt e termos de serviço dos sites
- Use apenas para fins educacionais e legítimos
- Não utilize para atividades maliciosas ou não autorizadas

## 🐛 Solução de Problemas

### Erro ao instalar dependências

Se tiver problemas ao instalar as dependências, atualize o pip:
```bash
pip install --upgrade pip
```

### Porta já em uso

Se a porta 5000 já estiver em uso, defina outra porta:
```bash
PORT=8080 python app.py
```

### Erro de CORS

O Flask já está configurado para servir arquivos estáticos corretamente. Se encontrar problemas de CORS, verifique se está acessando através de `localhost` e não do sistema de arquivos.
