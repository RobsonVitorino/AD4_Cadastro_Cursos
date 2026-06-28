const database = require('../config/database');

function validarCurso(body) {
    const nome = String(body.nome || '').trim();
    const sigla = String(body.sigla || '').trim();
    const descricao = String(body.descricao || '').trim();
    const idCoordenador = Number(body.id_coordenador);

    if (!nome || !sigla || !descricao || !Number.isInteger(idCoordenador)) {
        return {
            erro: 'Informe nome, sigla, descricao e id_coordenador valido.'
        };
    }

    return {
        curso: {
            nome,
            sigla,
            descricao,
            id_coordenador: idCoordenador
        }
    };
}

async function listarCursos(req, res) {
    try {
        const cursos = await database.all('SELECT * FROM cursos ORDER BY id');
        res.json(cursos);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao listar cursos.' });
    }
}

async function buscarCursoPorId(req, res) {
    try {
        const curso = await database.get('SELECT * FROM cursos WHERE id = ?', [req.params.id]);

        if (!curso) {
            res.status(404).json({ erro: 'Curso nao encontrado.' });
            return;
        }

        res.json(curso);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao buscar curso.' });
    }
}

async function criarCurso(req, res) {
    const validacao = validarCurso(req.body);

    if (validacao.erro) {
        res.status(400).json({ erro: validacao.erro });
        return;
    }

    const { nome, sigla, descricao, id_coordenador } = validacao.curso;

    try {
        const resultado = await database.run(
            'INSERT INTO cursos (nome, sigla, descricao, id_coordenador) VALUES (?, ?, ?, ?)',
            [nome, sigla, descricao, id_coordenador]
        );
        const cursoCriado = await database.get('SELECT * FROM cursos WHERE id = ?', [resultado.id]);

        res.status(201).json(cursoCriado);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao criar curso.' });
    }
}

async function atualizarCurso(req, res) {
    const validacao = validarCurso(req.body);

    if (validacao.erro) {
        res.status(400).json({ erro: validacao.erro });
        return;
    }

    const { nome, sigla, descricao, id_coordenador } = validacao.curso;

    try {
        const resultado = await database.run(
            'UPDATE cursos SET nome = ?, sigla = ?, descricao = ?, id_coordenador = ? WHERE id = ?',
            [nome, sigla, descricao, id_coordenador, req.params.id]
        );

        if (resultado.changes === 0) {
            res.status(404).json({ erro: 'Curso nao encontrado.' });
            return;
        }

        const cursoAtualizado = await database.get('SELECT * FROM cursos WHERE id = ?', [req.params.id]);
        res.json(cursoAtualizado);
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao atualizar curso.' });
    }
}

async function excluirCurso(req, res) {
    try {
        const resultado = await database.run('DELETE FROM cursos WHERE id = ?', [req.params.id]);

        if (resultado.changes === 0) {
            res.status(404).json({ erro: 'Curso nao encontrado.' });
            return;
        }

        res.status(204).send();
    } catch (error) {
        res.status(500).json({ erro: 'Erro ao excluir curso.' });
    }
}

module.exports = {
    listarCursos,
    buscarCursoPorId,
    criarCurso,
    atualizarCurso,
    excluirCurso
};
