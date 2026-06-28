const API_URL = 'http://localhost:3000/cursos';

const cursoForm = document.getElementById('cursoForm');
const cursoId = document.getElementById('cursoId');
const nome = document.getElementById('nome');
const sigla = document.getElementById('sigla');
const descricao = document.getElementById('descricao');
const idCoordenador = document.getElementById('id_coordenador');
const corpoTabela = document.getElementById('corpoTabela');
const totalCursos = document.getElementById('totalCursos');
const botaoSalvar = document.getElementById('botaoSalvar');
const botaoCancelar = document.getElementById('botaoCancelar');

let cursos = [];

async function carregarCursos() {
    const resposta = await fetch(API_URL);
    cursos = await resposta.json();
    renderizarTabela();
}

function renderizarTabela() {
    corpoTabela.innerHTML = '';
    totalCursos.textContent = `${cursos.length} curso(s)`;

    if (cursos.length === 0) {
        const linha = document.createElement('tr');
        linha.innerHTML = '<td colspan="6" class="vazio">Nenhum curso cadastrado.</td>';
        corpoTabela.appendChild(linha);
        return;
    }

    cursos.forEach((curso) => {
        const linha = document.createElement('tr');

        linha.innerHTML = `
            <td>${curso.id}</td>
            <td>${curso.nome}</td>
            <td>${curso.sigla}</td>
            <td>${curso.descricao}</td>
            <td>${curso.id_coordenador}</td>
            <td class="acoes-tabela">
                <button type="button" class="editar" data-id="${curso.id}">Editar</button>
                <button type="button" class="excluir" data-id="${curso.id}">Excluir</button>
            </td>
        `;

        corpoTabela.appendChild(linha);
    });
}

function obterDadosFormulario() {
    return {
        nome: nome.value.trim(),
        sigla: sigla.value.trim(),
        descricao: descricao.value.trim(),
        id_coordenador: Number(idCoordenador.value)
    };
}

function limparFormulario() {
    cursoForm.reset();
    cursoId.value = '';
    botaoSalvar.textContent = 'Salvar curso';
    botaoCancelar.style.display = 'none';
}

function preencherFormulario(curso) {
    cursoId.value = curso.id;
    nome.value = curso.nome;
    sigla.value = curso.sigla;
    descricao.value = curso.descricao;
    idCoordenador.value = curso.id_coordenador;
    botaoSalvar.textContent = 'Atualizar curso';
    botaoCancelar.style.display = 'inline-block';
    nome.focus();
}

async function salvarCurso(event) {
    event.preventDefault();

    const id = cursoId.value;
    const dados = obterDadosFormulario();
    const url = id ? `${API_URL}/${id}` : API_URL;
    const metodo = id ? 'PUT' : 'POST';

    const resposta = await fetch(url, {
        method: metodo,
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dados)
    });

    if (!resposta.ok) {
        alert('Nao foi possivel salvar o curso.');
        return;
    }

    limparFormulario();
    await carregarCursos();
}

async function excluirCurso(id) {
    const confirmado = confirm('Deseja realmente excluir este curso?');

    if (!confirmado) {
        return;
    }

    const resposta = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    if (!resposta.ok) {
        alert('Nao foi possivel excluir o curso.');
        return;
    }

    await carregarCursos();
}

corpoTabela.addEventListener('click', (event) => {
    const botao = event.target;
    const id = Number(botao.dataset.id);

    if (botao.classList.contains('editar')) {
        const curso = cursos.find((item) => item.id === id);
        preencherFormulario(curso);
    }

    if (botao.classList.contains('excluir')) {
        excluirCurso(id);
    }
});

cursoForm.addEventListener('submit', salvarCurso);
botaoCancelar.addEventListener('click', limparFormulario);

limparFormulario();
carregarCursos();
