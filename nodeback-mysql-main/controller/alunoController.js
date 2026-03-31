const repository = require('../repository/alunoRepository')

// listar alunos
exports.listar = (req, resp) => {
    repository.listarAlunos((erro, resultado) => {
        if (erro) {
            resp.send("Erro no banco")
        } else {
            resp.json(resultado)
        }
    })
}

// inserir aluno
exports.inserir = (req, resp) => {
    const dados = req.body

    repository.inserirAlunos(dados, (erro, resultado) => {
        if (erro) {
            resp.send("Erro ao inserir ")
        } else {
            resp.json(resultado)
        }
    })
}