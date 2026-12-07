# Cibersão

Site educativo sobre cibersegurança com uma estética Windows retrô (pixel art, fundo Bliss, janelas sobrepostas). O utilizador percorre três situações do quotidiano digital — **Phishing**, **Site inseguro** e **Palavra-passe** — através de ecrãs que simulam o problema, seguidos de uma explicação com boas práticas.

## 🌐 Ver online

Depois de publicado no GitHub Pages:

`https://<o-teu-utilizador>.github.io/cibersao/`

## 🗂️ Estrutura

| Código | Página | Ficheiro | Descrição |
|---|---|---|---|
| P1 | Início | `index.html` | Ecrã de boas-vindas (BEM-VINDO + botão "Utilizador") |
| P2 | Situações | `situacoes.html` | Índice com 4 ícones de desktop e janela do Paint |
| P3 | Phishing | `phishing.html` | Chat da Chitchatroom com mensagem de scam |
| P4 | Link suspeito | `link-suspeito.html` | Falso banco BancoInc com formulário de login |
| P5 | Página de erro | `erro-phishing.html` | "Deixaste as tuas informações pessoais vulneráveis" |
| P6 | Explicação | `explicacao-phishing.html` | Bloco de notas com explicação do phishing |
| P7 | Site inseguro | `site-inseguro.html` | Loja falsa Amozanite com 6 produtos |
| P8 | Finalizar | `finalizar.html` | Checkout falso + checkbox de privacidade |
| P9 | Erro na compra | `erro-compra.html` | "Erro na compra" |
| P10 | Explicação | `explicacao-site.html` | 8 pop-ups explicativos sobre o site inseguro |
| P11 | Palavra-passe | `palavra-passe.html` | Registo falso na rede Tikokok |
| P12 | Escolha | `escolha.html` | Janela "Documentos" com 12 opções e checkboxes |
| P13 | Incorreto | `incorreto.html` | "Ainda consegues melhorar" |
| P14 | Correto | `correto.html` | "É exatamente isso" |
| P15 | Cuidados | `cuidados-password.html` | 3 janelas com boas práticas de palavra-passe |
| P16 | Sobre | `sobre.html` | Autoria, âmbito, como funciona e sobre o projeto |

## ▶️ Correr localmente

**Opção 1 — abrir diretamente no browser**

Abrir `index.html` com duplo clique.

**Opção 2 — servidor local (recomendado)**

```bash
# Python 3
python3 -m http.server 8000

# ou Node
npx serve