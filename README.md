# 🎵 Alef Produções e Eventos - Website Oficial

Website profissional, moderno e responsivo desenvolvido para a **Alef Produções e Eventos**, especializada em sonorização, iluminação cênica, telões de LED, DJs e estruturas para eventos.

---

## 🌟 Principais Recursos

- **Design Moderno e Responsivo:** Otimizado para smartphones, tablets e computadores.
- **Simulador de Orçamento Interativo:** Permite ao cliente escolher tipo de evento, número de convidados e serviços desejados, gerando um orçamento pronto para envio direto pelo WhatsApp.
- **Galeria com Filtros & Lightbox:** Visualização filtrável de fotos de casamentos, eventos corporativos, 15 anos e shows com modal em tela cheia.
- **Seção de Serviços Completa:** Detalhes de sonorização profissional, iluminação cênica DMX, painéis de LED P3, DJs, estruturas Box Truss e produção completa.
- **Integração com WhatsApp:** Botões de orçamento rápido em cada serviço, no simulador, no rodapé e botão flutuante com animação.
- **Depoimentos & FAQ:** Prova social com avaliações 5 estrelas e perguntas frequentes com acordeão interativo.
- **Formulário de Contato Inteligente:** Validação e redirecionamento direto com os dados preenchidos para o WhatsApp.

---

## 📁 Estrutura de Arquivos

```
Meusite/
├── index.html                # Estrutura principal do site
├── css/
│   └── style.css            # Estilização completa, variáveis, animações e responsividade
├── js/
│   └── script.js            # Lógica interativa, simulador, filtros de galeria e WhatsApp
├── assets/
│   └── images/              # Imagens dos serviços, hero banner e galeria
└── README.md                # Documentação do projeto
```

---

## 🚀 Como Executar Localmente

Você pode abrir o arquivo `index.html` diretamente no seu navegador, ou rodar um servidor local:

### Com Python:
```bash
python3 -m http.server 3000
```
Acesse no seu navegador: `http://localhost:3000`

### Com Node.js / NPX:
```bash
npx serve .
```

---

## ⚙️ Como Personalizar

### 1. Alterar o Número do WhatsApp:
No arquivo `js/script.js`, na linha 7:
```javascript
const WHATSAPP_NUMBER = '5511999999999'; // Insira o seu DDD + Número (ex: 5511987654321)
```

No arquivo `index.html`, substitua `5511999999999` pelo seu número onde houver links `https://wa.me/5511999999999`.

### 2. Alterar E-mail e Redes Sociais:
No arquivo `index.html`, na seção de contato e no rodapé, altere o e-mail (`contato@alefproducoes.com.br`) e os links das redes sociais (Instagram, Facebook, YouTube).

---

## 🌐 Publicação Online (Deploy)

Este site é 100% estático (HTML, CSS e JavaScript puros), pronto para publicação gratuita em:
- **GitHub Pages** (Basta ativar nas configurações do repositório em *Settings > Pages*)
- **Netlify** (Arraste a pasta ou conecte o repositório)
- **Vercel**
- **Hospedagem cPanel / Hostinger / etc.**
