document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('extractForm');
    const urlInput = document.getElementById('urlInput');
    const extractBtn = document.getElementById('extractBtn');
    const btnText = extractBtn.querySelector('.btn-text');
    const loader = extractBtn.querySelector('.loader');
    const errorDiv = document.getElementById('error');
    const resultDiv = document.getElementById('result');
    const htmlOutput = document.getElementById('htmlOutput');
    const urlDisplay = document.getElementById('urlDisplay');
    const sizeDisplay = document.getElementById('sizeDisplay');
    const copyBtn = document.getElementById('copyBtn');
    const downloadBtn = document.getElementById('downloadBtn');

    let currentHtml = '';

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const url = urlInput.value.trim();
        if (!url) return;

        // Reset estado
        errorDiv.style.display = 'none';
        resultDiv.style.display = 'none';
        extractBtn.disabled = true;
        btnText.style.display = 'none';
        loader.style.display = 'inline-block';

        try {
            const response = await fetch('/api/extract', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ url })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Erro ao extrair HTML');
            }

            // Sucesso
            currentHtml = data.html;
            htmlOutput.textContent = data.html;
            urlDisplay.textContent = `URL: ${data.url}`;
            sizeDisplay.textContent = `Tamanho: ${formatBytes(data.size)}`;

            resultDiv.style.display = 'block';

            // Scroll suave para o resultado
            setTimeout(() => {
                resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);

        } catch (error) {
            errorDiv.textContent = error.message;
            errorDiv.style.display = 'block';
        } finally {
            extractBtn.disabled = false;
            btnText.style.display = 'inline-block';
            loader.style.display = 'none';
        }
    });

    // Copiar HTML
    copyBtn.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(currentHtml);

            const originalText = copyBtn.textContent;
            copyBtn.textContent = '✅ Copiado!';
            copyBtn.style.background = '#4caf50';
            copyBtn.style.color = 'white';

            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.background = '';
                copyBtn.style.color = '';
            }, 2000);
        } catch (error) {
            alert('Erro ao copiar: ' + error.message);
        }
    });

    // Download HTML
    downloadBtn.addEventListener('click', () => {
        const blob = new Blob([currentHtml], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'extracted-html-' + Date.now() + '.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        const originalText = downloadBtn.textContent;
        downloadBtn.textContent = '✅ Baixado!';
        downloadBtn.style.background = '#4caf50';
        downloadBtn.style.color = 'white';

        setTimeout(() => {
            downloadBtn.textContent = originalText;
            downloadBtn.style.background = '';
            downloadBtn.style.color = '';
        }, 2000);
    });

    // Formatar bytes
    function formatBytes(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    }
});
