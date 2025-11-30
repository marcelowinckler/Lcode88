from flask import Flask, request, jsonify, send_from_directory
import requests
from urllib.parse import urlparse
import os

app = Flask(__name__, static_folder='public', static_url_path='')

@app.route('/')
def index():
    return send_from_directory('public', 'index.html')

@app.route('/api/extract', methods=['POST'])
def extract_html():
    try:
        data = request.get_json()
        url = data.get('url')

        if not url:
            return jsonify({'error': 'URL é obrigatória'}), 400

        # Validar URL
        try:
            parsed_url = urlparse(url)
            if not parsed_url.scheme:
                url = 'https://' + url
            parsed_url = urlparse(url)
            if not parsed_url.netloc:
                return jsonify({'error': 'URL inválida'}), 400
        except Exception as e:
            return jsonify({'error': 'URL inválida'}), 400

        # Fazer requisição para obter o HTML
        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }

        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()

        html_content = response.text

        return jsonify({
            'success': True,
            'url': url,
            'html': html_content,
            'size': len(html_content)
        })

    except requests.exceptions.RequestException as e:
        return jsonify({
            'error': f'Erro ao acessar o site: {str(e)}'
        }), 500
    except Exception as e:
        return jsonify({
            'error': f'Erro ao extrair HTML: {str(e)}'
        }), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
