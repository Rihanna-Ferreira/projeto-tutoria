const nomeAluno = document.getElementById('nomeAluno');
const addAluno = document.getElementById('addAluno');
const listaAlunos = document.getElementById('listaAlunos');
const painelAluno = document.getElementById('painelAluno');
const tituloAluno = document.getElementById('tituloAluno');

const turmaAluno = document.getElementById('turmaAluno');
const notaAluno = document.getElementById('notaAluno');
const frequenciaAluno = document.getElementById('frequenciaAluno');
const epAluno = document.getElementById('epAluno');
const esAluno = document.getElementById('esAluno');
const etAluno = document.getElementById('etAluno');
const projeto1 = document.getElementById('projeto1');
const projeto2 = document.getElementById('projeto2');
const engajamentoProva = document.getElementById('engajamentoProva');
const engajamentoEscolar = document.getElementById('engajamentoEscolar');
const participacao = document.getElementById('participacao');
const responsavel = document.getElementById('responsavel');
const media1 = document.getElementById('media1');
const media2 = document.getElementById('media2');
const media3 = document.getElementById('media3');
const media4 = document.getElementById('media4');
const pontosFortes = document.getElementById('pontosFortes');
const pontosMelhorar = document.getElementById('pontosMelhorar');
const metaAluno = document.getElementById('metaAluno');
const salvarAluno = document.getElementById('salvarAluno');
const voltar = document.getElementById('voltar');

let alunos = JSON.parse(localStorage.getItem('alunosPEI')) || {};
let alunoAtual = null;

function atualizarLista() {
  listaAlunos.innerHTML = '';
  Object.keys(alunos).forEach(nome => {
    const li = document.createElement('li');
    li.textContent = nome;
    li.onclick = () => abrirAluno(nome);
    listaAlunos.appendChild(li);
  });
}

function abrirAluno(nome) {
  alunoAtual = nome;
  const dados = alunos[nome] || {};
  tituloAluno.textContent = nome;

  turmaAluno.value = dados.turma || '';
  notaAluno.value = dados.nota || '';
  frequenciaAluno.value = dados.frequencia || '';
  epAluno.value = dados.ep || '';
  esAluno.value = dados.es || '';
  etAluno.value = dados.et || '';
  projeto1.value = dados.projeto1 || '';
  projeto2.value = dados.projeto2 || '';
  engajamentoProva.value = dados.engajamentoProva || '';
  engajamentoEscolar.value = dados.engajamentoEscolar || '';
  participacao.value = dados.participacao || '';
  responsavel.value = dados.responsavel || '';
  media1.value = dados.media1 || '';
  media2.value = dados.media2 || '';
  media3.value = dados.media3 || '';
  media4.value = dados.media4 || '';
  pontosFortes.value = dados.pontosFortes || '';
  pontosMelhorar.value = dados.pontosMelhorar || '';
  metaAluno.value = dados.metaAluno || '';

  document.getElementById('cadastroAluno').classList.add('oculto');
  painelAluno.classList.remove('oculto');
}

function salvarDados() {
  if (!alunoAtual) return;
  alunos[alunoAtual] = {
    turma: turmaAluno.value,
    nota: notaAluno.value,
    frequencia: frequenciaAluno.value,
    ep: epAluno.value,
    es: esAluno.value,
    et: etAluno.value,
    projeto1: projeto1.value,
    projeto2: projeto2.value,
    engajamentoProva: engajamentoProva.value,
    engajamentoEscolar: engajamentoEscolar.value,
    participacao: participacao.value,
    responsavel: responsavel.value,
    media1: media1.value,
    media2: media2.value,
    media3: media3.value,
    media4: media4.value,
    pontosFortes: pontosFortes.value,
    pontosMelhorar: pontosMelhorar.value,
    metaAluno: metaAluno.value
  };
  localStorage.setItem('alunosPEI', JSON.stringify(alunos));
  alert('✅ Dados salvos com sucesso!');
}

function voltarLista() {
  painelAluno.classList.add('oculto');
  document.getElementById('cadastroAluno').classList.remove('oculto');
}

addAluno.onclick = () => {
  const nome = nomeAluno.value.trim();
  if (!nome) return alert('Digite o nome do aluno.');
  if (alunos[nome]) return alert('Este aluno já existe.');
  alunos[nome] = {};
  localStorage.setItem('alunosPEI', JSON.stringify(alunos));
  nomeAluno.value = '';
  atualizarLista();
};

salvarAluno.onclick = salvarDados;
voltar.onclick = voltarLista;
atualizarLista();
