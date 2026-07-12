// ==========================================================
// Caderno de Português — interatividade
// ==========================================================

document.addEventListener('DOMContentLoaded', () => {
  iniciarMenuMobile();
  iniciarNavegacaoAtiva();
  iniciarCartoesClasse();
  iniciarAcordeoes();
  iniciarAbasVerbos();
  iniciarRevelacaoAoRolar();
  iniciarQuiz();
});

// ---------- menu mobile ----------
function iniciarMenuMobile() {
  const botao = document.getElementById('menu-alternar');
  const nav = document.getElementById('navegacao');
  if (!botao || !nav) return;

  botao.addEventListener('click', () => {
    const aberto = nav.classList.toggle('esta-aberto');
    botao.classList.toggle('esta-ativo', aberto);
    botao.setAttribute('aria-expanded', String(aberto));
  });

  nav.querySelectorAll('.navegacao__link').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('esta-aberto');
      botao.classList.remove('esta-ativo');
      botao.setAttribute('aria-expanded', 'false');
    });
  });
}

// ---------- destaque do link ativo na navegação ----------
function iniciarNavegacaoAtiva() {
  const secoes = document.querySelectorAll('main section[id], .hero');
  const links = document.querySelectorAll('.navegacao__link');
  if (!secoes.length || !links.length) return;

  const mapaLinks = new Map();
  links.forEach((link) => {
    const alvo = link.getAttribute('href').replace('#', '');
    mapaLinks.set(alvo, link);
  });

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        const id = entrada.target.id || 'topo';
        const link = mapaLinks.get(id);
        if (!link) return;
        if (entrada.isIntersecting) {
          links.forEach((l) => l.classList.remove('is-ativo'));
          link.classList.add('is-ativo');
        }
      });
    },
    { rootMargin: '-45% 0px -45% 0px' }
  );

  secoes.forEach((secao) => observador.observe(secao));
}

// ---------- cartões de classe gramatical (flip) ----------
function iniciarCartoesClasse() {
  document.querySelectorAll('.cartao-classe').forEach((cartao) => {
    cartao.addEventListener('click', () => {
      cartao.classList.toggle('is-virado');
    });
  });
}

// ---------- acordeões ----------
function iniciarAcordeoes() {
  document.querySelectorAll('.item-acordeon').forEach((item) => {
    const botao = item.querySelector('.acordeon__cabecalho');
    if (!botao) return;
    botao.addEventListener('click', () => {
      const aberto = item.classList.toggle('is-aberto');
      botao.setAttribute('aria-expanded', String(aberto));
    });
  });
}

// ---------- abas de verbos ----------
function iniciarAbasVerbos() {
  const abas = Array.from(document.querySelectorAll('.aba'));
  if (!abas.length) return;

  function selecionarAba(aba) {
    abas.forEach((outra) => {
      const ativa = outra === aba;
      outra.classList.toggle('is-ativa', ativa);
      outra.setAttribute('aria-selected', String(ativa));
      outra.tabIndex = ativa ? 0 : -1;
      const painel = document.getElementById(outra.getAttribute('aria-controls'));
      if (painel) painel.hidden = !ativa;
    });
    aba.focus();
  }

  abas.forEach((aba, indice) => {
    aba.addEventListener('click', () => selecionarAba(aba));
    aba.addEventListener('keydown', (evento) => {
      let novoIndice = null;
      if (evento.key === 'ArrowRight') novoIndice = (indice + 1) % abas.length;
      if (evento.key === 'ArrowLeft') novoIndice = (indice - 1 + abas.length) % abas.length;
      if (novoIndice !== null) {
        evento.preventDefault();
        selecionarAba(abas[novoIndice]);
      }
    });
  });
}

// ---------- revelar elementos ao rolar a página ----------
function iniciarRevelacaoAoRolar() {
  const alvos = document.querySelectorAll('.revelar');
  if (!alvos.length) return;

  if (!('IntersectionObserver' in window)) {
    alvos.forEach((alvo) => alvo.classList.add('is-visivel'));
    return;
  }

  const observador = new IntersectionObserver(
    (entradas, obs) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('is-visivel');
          obs.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  alvos.forEach((alvo) => observador.observe(alvo));
}

// ---------- quiz ----------
const PERGUNTAS_QUIZ = [
  {
    pergunta: 'Em "Ela correu <strong>rapidamente</strong>", a palavra em destaque é:',
    opcoes: ['Substantivo', 'Advérbio', 'Adjetivo', 'Pronome'],
    correta: 1,
    explicacao: '"Rapidamente" indica o modo como a ação aconteceu — por isso é um advérbio.'
  },
  {
    pergunta: 'Qual frase usa a crase corretamente?',
    opcoes: [
      'Vou a escola todos os dias.',
      'Vou à escola todos os dias.',
      'Vou à pé para o trabalho.',
      'Dei o livro à ele.'
    ],
    correta: 1,
    explicacao: '"À escola" junta a preposição "a" com o artigo feminino "a" de "escola". Antes de palavra masculina ("pé") ou pronome ("ele"), não há crase.'
  },
  {
    pergunta: 'Complete: "Ele chegou ___ uma hora."',
    opcoes: ['a', 'há', 'à', 'Há'],
    correta: 1,
    explicacao: '"Há" vem do verbo haver e indica tempo passado — equivale a "faz uma hora".'
  },
  {
    pergunta: 'Complete: "Queria sair, ___ estava chovendo."',
    opcoes: ['mais', 'mas'],
    correta: 1,
    explicacao: '"Mas" é conjunção adversativa, equivalente a "porém". "Mais" indica quantidade.'
  },
  {
    pergunta: 'Qual é o tempo verbal de "comeremos"?',
    opcoes: ['Pretérito perfeito', 'Presente', 'Futuro do presente', 'Imperativo'],
    correta: 2,
    explicacao: '"Comeremos" tem a terminação "-remos", típica do futuro do presente.'
  },
  {
    pergunta: 'Em "O livro que comprei é ótimo", a palavra "que" é:',
    opcoes: ['Conjunção', 'Pronome relativo', 'Advérbio', 'Preposição'],
    correta: 1,
    explicacao: '"Que" retoma "livro" e introduz uma oração com mais informação sobre ele — função de pronome relativo.'
  },
  {
    pergunta: 'Qual frase tem a concordância verbal correta?',
    opcoes: [
      'Fazem dois anos que ele partiu.',
      'Faz dois anos que ele partiu.',
      'Fazem dois ano que ele partiu.',
      'Fazia dois anos que ele partiu, hoje.'
    ],
    correta: 1,
    explicacao: 'Indicando tempo decorrido, o verbo "fazer" é impessoal e fica sempre na 3ª pessoa do singular: "faz dois anos".'
  },
  {
    pergunta: 'Complete: "Ele faltou à aula ___ estava doente."',
    opcoes: ['por que', 'por quê', 'porque', 'porquê'],
    correta: 2,
    explicacao: '"Porque" (junto, sem acento) introduz uma explicação — o motivo de ele ter faltado.'
  }
];

const LETRAS = ['A', 'B', 'C', 'D'];

function iniciarQuiz() {
  const contêiner = document.getElementById('quiz-app');
  if (!contêiner) return;

  let indiceAtual = 0;
  let pontuacao = 0;
  let respondida = false;

  renderizarPergunta();

  function renderizarPergunta() {
    respondida = false;
    const total = PERGUNTAS_QUIZ.length;
    const dados = PERGUNTAS_QUIZ[indiceAtual];
    const progresso = Math.round((indiceAtual / total) * 100);

    contêiner.innerHTML = `
      <div class="quiz__progresso">
        <div class="quiz__barra"><div class="quiz__barra-preenchida" style="width:${progresso}%"></div></div>
        <p class="quiz__contador">Pergunta ${indiceAtual + 1} de ${total}</p>
      </div>
      <div class="quiz__cartao">
        <p class="quiz__pergunta">${dados.pergunta}</p>
        <div class="quiz__opcoes" role="group" aria-label="Alternativas"></div>
        <div class="quiz__explicacao-espaco"></div>
        <div class="quiz__rodape"></div>
      </div>
    `;

    const listaOpcoes = contêiner.querySelector('.quiz__opcoes');
    dados.opcoes.forEach((opcao, indice) => {
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = 'quiz__opcao';
      botao.innerHTML = `<span class="quiz__opcao-letra">${LETRAS[indice]}</span><span>${opcao}</span>`;
      botao.addEventListener('click', () => responder(indice, botao));
      listaOpcoes.appendChild(botao);
    });
  }

  function responder(indiceEscolhido, botaoEscolhido) {
    if (respondida) return;
    respondida = true;

    const dados = PERGUNTAS_QUIZ[indiceAtual];
    const correta = indiceEscolhido === dados.correta;
    if (correta) pontuacao += 1;

    const opcoes = contêiner.querySelectorAll('.quiz__opcao');
    opcoes.forEach((opcao, indice) => {
      opcao.disabled = true;
      if (indice === dados.correta) opcao.classList.add('is-correta');
      else if (indice === indiceEscolhido) opcao.classList.add('is-errada');
    });

    const espacoExplicacao = contêiner.querySelector('.quiz__explicacao-espaco');
    espacoExplicacao.innerHTML = `
      <div class="quiz__explicacao">
        <p>${correta ? 'Isso mesmo! ' : 'Quase — '}${dados.explicacao}</p>
      </div>
    `;

    const rodape = contêiner.querySelector('.quiz__rodape');
    const ehUltima = indiceAtual === PERGUNTAS_QUIZ.length - 1;
    const botaoAvancar = document.createElement('button');
    botaoAvancar.type = 'button';
    botaoAvancar.className = 'botao botao--principal';
    botaoAvancar.textContent = ehUltima ? 'Ver resultado' : 'Próxima pergunta';
    botaoAvancar.addEventListener('click', () => {
      if (ehUltima) {
        renderizarResultado();
      } else {
        indiceAtual += 1;
        renderizarPergunta();
      }
    });
    rodape.appendChild(botaoAvancar);
  }

  function renderizarResultado() {
    const total = PERGUNTAS_QUIZ.length;
    let mensagem;
    if (pontuacao === total) {
      mensagem = 'Mandou muito bem — nenhum erro!';
    } else if (pontuacao >= total * 0.6) {
      mensagem = 'Muito bom! Vale revisar só alguns pontos.';
    } else {
      mensagem = 'Dá uma olhada de novo na gramática e na ortografia e tente outra vez.';
    }

    contêiner.innerHTML = `
      <div class="quiz__progresso">
        <div class="quiz__barra"><div class="quiz__barra-preenchida" style="width:100%"></div></div>
        <p class="quiz__contador">Quiz concluído</p>
      </div>
      <div class="quiz__cartao">
        <div class="quiz__resultado">
          <p class="quiz__resultado-numero">${pontuacao}/${total}</p>
          <p class="quiz__resultado-mensagem">${mensagem}</p>
          <button type="button" class="botao botao--principal" id="quiz-refazer">Refazer o quiz</button>
        </div>
      </div>
    `;

    document.getElementById('quiz-refazer').addEventListener('click', () => {
      indiceAtual = 0;
      pontuacao = 0;
      renderizarPergunta();
    });
  }
}