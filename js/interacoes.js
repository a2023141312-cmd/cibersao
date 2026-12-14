/* ======================================================
   Cibersão — interações
   ====================================================== */
document.addEventListener('DOMContentLoaded', () => {
  iniciarP3();
  iniciarP4();
  iniciarP7();
  iniciarP8();
  iniciarP10();
  iniciarP11Typing();
  iniciarP12();
  iniciarP16Tabs();
});

/* ---------- P3: typewriting nas mensagens ---------- */
function iniciarP3() {
  const msgTexto = document.querySelector('.msg-recebida .msg-conteudo');
  const textoResp = document.getElementById('texto-resposta');
  if (!msgTexto && !textoResp) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const textoOriginal1 = msgTexto ? msgTexto.innerHTML : '';
  const textoOriginal2 = textoResp ? textoResp.textContent : '';

  if (msgTexto) msgTexto.innerHTML = '';
  if (textoResp) textoResp.textContent = '';

  function escreverHTML(container, html, velocidade, callback) {
    const temp = document.createElement('div');
    temp.innerHTML = html;
    container.innerHTML = '';
    const textoTotal = temp.textContent;
    let idx = 0;

    function passo() {
      if (idx <= textoTotal.length) {
        container.textContent = textoTotal.slice(0, idx);
        idx++;
        setTimeout(passo, velocidade);
      } else {
        container.innerHTML = html;
        if (callback) callback();
      }
    }
    passo();
  }

  function escreverTexto(elemento, texto, velocidade, callback) {
    let i = 0;
    function passo() {
      if (i <= texto.length) {
        elemento.textContent = texto.slice(0, i);
        i++;
        setTimeout(passo, velocidade);
      } else if (callback) {
        callback();
      }
    }
    passo();
  }

  setTimeout(() => {
    if (msgTexto) {
      escreverHTML(msgTexto, textoOriginal1, 20, () => {
        if (textoResp) {
          setTimeout(() => {
            escreverTexto(textoResp, textoOriginal2, 25);
          }, 500);
        }
      });
    } else if (textoResp) {
      escreverTexto(textoResp, textoOriginal2, 25);
    }
  }, 400);
}

  // A mensagem recebida tem HTML (<strong>, <a>) — escrevemos o texto completo do <p> que já está no HTML.
  // Para simplificar, fazemos typewriting no texto completo, mas preservando os elementos no fim.
  function escreverHTML(container, html, velocidade, callback) {
    // Solução robusta: criar um nó temporário e revelar letra a letra o texto, mantendo as tags.
    const temp = document.createElement('div');
    temp.innerHTML = html;
    container.innerHTML = '';

    const textoTotal = temp.textContent;
    let idx = 0;

    function passo() {
      if (idx <= textoTotal.length) {
        container.textContent = textoTotal.slice(0, idx);
        idx++;
        setTimeout(passo, velocidade);
      } else {
        // No fim, restaurar o HTML original (com <strong> e <a>)
        container.innerHTML = html;
        if (callback) callback();
      }
    }
    passo();
  }

  setTimeout(() => {
    if (msgTexto) {
      escreverHTML(msgTexto, textoOriginal1, 20, () => {
        if (textoResp) {
          setTimeout(() => {
            escreverTexto(textoResp, textoOriginal2, 25);
          }, 500);
        }
      });
    } else if (textoResp) {
      escreverTexto(textoResp, textoOriginal2, 25);
    }
  }, 400);
}

/* ---------- P4: esqueci-me da palavra-passe ---------- */
function iniciarP4() {
  const btn = document.getElementById('btn-esqueci');
  const pass = document.getElementById('pass');
  const entrar = document.getElementById('btn-entrar');
  if (!btn || !pass || !entrar) return;

  btn.addEventListener('click', () => {
    pass.value = '*********';
    entrar.classList.remove('desativado');
    entrar.removeAttribute('aria-disabled');
    entrar.removeAttribute('tabindex');
  });
}

/* ---------- P7: toggle nos botões + contador 1 por produto ---------- */
function iniciarP7() {
  const contador = document.getElementById('contador-carrinho');
  const carrinho = document.querySelector('.loja-carrinho');
  if (!contador) return;

  const adicionados = new Set();

  document.querySelectorAll('.btn-adicionar').forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const chave = index;

      if (adicionados.has(chave)) {
        adicionados.delete(chave);
        btn.classList.remove('adicionado');
        btn.textContent = 'Adicionar';
      } else {
        adicionados.add(chave);
        btn.classList.add('adicionado');
        btn.textContent = 'Adicionado ✓';
      }

      contador.textContent = adicionados.size;
    });
  });

  if (carrinho) carrinho.style.pointerEvents = 'auto';
}

/* ---------- P8: ativa "Encomendar" com a checkbox ---------- */
function iniciarP8() {
  const check = document.getElementById('check-aceito');
  const btn = document.getElementById('btn-encomendar');
  if (!check || !btn) return;

  check.addEventListener('change', () => {
    if (check.checked) {
      btn.classList.remove('desativado');
      btn.removeAttribute('aria-disabled');
      btn.removeAttribute('tabindex');
    } else {
      btn.classList.add('desativado');
      btn.setAttribute('aria-disabled', 'true');
      btn.setAttribute('tabindex', '-1');
    }
  });
}

/* ---------- P10: pop-ups sequenciais ---------- */
function iniciarP10() {
  const popup = document.getElementById('popup-p10');
  const texto = document.getElementById('popup-p10-texto');
  const seta = document.getElementById('popup-p10-seta');
  const btnProximo = document.getElementById('popup-p10-proximo');
  if (!popup) return;

  const passos = [
    {
      texto: 'Muitos browsers atuais identificam automaticamente quando um site é inseguro. Emitindo um aviso, no entanto, isto não é 100% garantido, portanto, é sempre melhor termos as seguintes informações em mente.',
      anchor: null
    },
    {
      texto: 'Aqui está a faltar algo. Um site seguro apresenta sempre um selo que comprova essa fidedignidade. Ao lado do link encontrarás um ícone de um cadeado, ou até de um escudo, indicando que o site é seguro.',
      anchor: '#url-p10', offsetX: -140, seta: 'baixo', margemAcima: 6
    },
    {
      texto: 'O próprio link pode falar muito no caso de um site com vulnerabilidades. Procura sempre estar em websites que apresentem "https" em seus urls, em vez de apenas "http". Os primeiros apresentam uma camada extra de encriptação, o que garante que os nossos dados são mantidos privados e seguros. Lembra-te, "S" de "Segurança".',
      anchor: '#url-p10', offsetX: -40, seta: 'baixo', margemAcima: 6
    },
    {
      texto: 'O link apresenta um formato incomum que não estás habituado a ver? Suspeita! Averigua se o nome do website e o nome apresentado no link correspondem, se há outros pequenos erros na escrita.',
      anchor: '#url-p10', offsetX: 60, seta: 'baixo', margemAcima: 6
    },
    {
      texto: 'O site tem uma aparência pouco profissional? Ou com óbvias falhas de design? Isso também pode ser um sinal, e não apenas um descuido do designer contratado.',
      anchor: '.loja-grelha', seta: 'cima', margemAbaixo: 12
    },
    {
      texto: 'Procura a existência de informações de contacto. Muitas vezes, esse tipo de sites omitem sua localização ou números de telefone.',
      anchor: '.loja-rodape-vazio', seta: 'baixo', margemAcima: 12
    },
    {
      texto: 'Mantém-te seguro. Se sentes que algo parece errado, suspeita!',
      anchor: null
    },
    {
      texto: 'Clica no X para voltares ao ecrã inicial.',
      anchor: null,
      ultimo: true
    }
  ];

  let atual = 0;

  function centralizar() {
    seta.hidden = true;
    const w = popup.offsetWidth;
    const h = popup.offsetHeight;
    popup.style.left = ((window.innerWidth - w) / 2) + 'px';
    popup.style.top  = ((window.innerHeight - h) / 2) + 'px';
  }

  function posicionar() {
    const passo = passos[atual];
    texto.textContent = passo.texto;
    btnProximo.hidden = !!passo.ultimo;

    if (passo.anchor) {
      const el = document.querySelector(passo.anchor);
      if (el) {
        requestAnimationFrame(() => {
          const r = el.getBoundingClientRect();
          const pw = popup.offsetWidth;
          const ph = popup.offsetHeight;
          let top, left;
          if (passo.seta === 'baixo') {
            top = r.top - ph - (passo.margemAcima || 16);
            left = r.left + r.width / 2 - pw / 2 + (passo.offsetX || 0);
          } else if (passo.seta === 'cima') {
            top = r.bottom + (passo.margemAbaixo || 16);
            left = r.left + r.width / 2 - pw / 2 + (passo.offsetX || 0);
          } else {
            top = r.bottom + 16;
            left = r.left;
          }
          left = Math.max(16, Math.min(left, window.innerWidth - pw - 16));
          top  = Math.max(16, Math.min(top,  window.innerHeight - ph - 16));
          popup.style.top  = top + 'px';
          popup.style.left = left + 'px';
          seta.hidden = false;
          seta.setAttribute('data-direcao', passo.seta || 'baixo');
        });
      } else {
        centralizar();
      }
    } else {
      centralizar();
    }
  }

  btnProximo.addEventListener('click', () => {
    if (atual < passos.length - 1) {
      atual++;
      posicionar();
    }
  });

  window.addEventListener('resize', () => {
    if (passos[atual] && passos[atual].anchor) posicionar();
    else centralizar();
  });

  setTimeout(posicionar, 50);
}
}
/* ---------- P11: typewriting nos campos ---------- */
function iniciarP11Typing() {
  const user = document.getElementById('user-tk');
  const email = document.getElementById('email-tk');
  if (!user || !email) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    user.value = user.dataset.texto || '';
    email.value = email.dataset.texto || '';
    return;
  }

  const userTexto = user.dataset.texto || '';
  const emailTexto = email.dataset.texto || '';
  user.value = '';
  email.value = '';

  function escrever(input, texto, velocidade, callback) {
    let i = 0;
    function passo() {
      if (i <= texto.length) {
        input.value = texto.slice(0, i);
        i++;
        setTimeout(passo, velocidade);
      } else if (callback) {
        callback();
      }
    }
    passo();
  }

  escrever(user, userTexto, 90, () => {
    setTimeout(() => escrever(email, emailTexto, 60), 700);
  });
}

/* ---------- P12: quiz das 12 opções ---------- */
function iniciarP12() {
  const form = document.getElementById('form-escolha');
  if (!form) return;

  const corretas = new Set(['B', 'D', 'H', 'K']);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const marcadas = [...form.querySelectorAll('input[type="checkbox"]:checked')]
      .map(cb => cb.value);

    if (marcadas.length === 0) {
      alert('Seleciona pelo menos uma opção.');
      return;
    }

    const todasCorretasMarcadas = [...corretas].every(v => marcadas.includes(v));
    const temErradas = marcadas.some(v => !corretas.has(v));

    if (todasCorretasMarcadas && !temErradas) {
      window.location.href = 'correto.html';
    } else {
      window.location.href = 'incorreto.html';
    }
  });

  const btnConcluir = document.querySelector('.p12-concluir');
  if (btnConcluir) {
    btnConcluir.addEventListener('click', (e) => {
      e.preventDefault();
      form.requestSubmit();
    });
  }
}

/* ---------- P16: tabs no fundo ---------- */
function iniciarP16Tabs() {
  const tabs = document.querySelectorAll('.pagina-sobre .tab');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    const botao = tab.querySelector('.tab-titulo');
    const aberta = tab.classList.contains('aberta') || botao.getAttribute('aria-expanded') === 'true';
    if (aberta) tab.classList.add('aberta');
    botao.setAttribute('aria-expanded', aberta ? 'true' : 'false');

    botao.addEventListener('click', () => {
      const vaiAbrir = !tab.classList.contains('aberta');
      tabs.forEach(t => {
        t.classList.remove('aberta');
        t.querySelector('.tab-titulo').setAttribute('aria-expanded', 'false');
      });
      if (vaiAbrir) {
        tab.classList.add('aberta');
        botao.setAttribute('aria-expanded', 'true');
      }
    });
  });
}
