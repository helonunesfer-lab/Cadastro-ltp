class CadastroError extends Error {
    constructor(erros) {
        super("Esta dando erro para a validacao do cadastro");
        this.name = "CadastroError";
        this.erros = erros;
    }
}
function validarcadastro( dados) {
    let erros = [];
    if (!dados.nome || dados.nome.length < 3) {
        erros.push("Seu nome deve ter no mínimo 3 caracteres");
    }
    if (!dados.email || !dados.email.includes("@")) {
        erros.push("Seu email é inválido");
    }
    if (!dados.senha || dados.senha.length < 6) {
        erros.push("Senha:ter no mínimo 6 caracteres");
    }
    if (!dados.idade || dados.idade < 18) {
        erros.push("O usuario deve ser maior de idade");
    }
    if (erros.length > 0) {
        throw new CadastroError(erros);
    }
    return true;
}
function processarCadastro(dados) {
    try {
        validarcadastro(dados);
        return {
            sucesso: true,
            dados: dados
        };
    } catch (erro) {
        if (erro instanceof CadastroError) {
            return {
                sucesso: false,
                erros: erro.erros
            };
        }
        return {
            sucesso: false,
            erros: ["Erro inesperado"]
        };
    }
}
console.log(processarCadastro({
    nome: "Heloísa Nunes",
    email: "HeloNunes@email.com",
    senha: "01052010",
    idade: 30
}
)
);
console.log(processarCadastro({
    nome: "he",
    email: "email-invalido",
    senha: "067",
    idade: 17
}
)
);