function pegarDadosFormulario(event) {
    // Impede o recarregamento da página (não envia para lugar nenhum!)
    event.preventDefault();

    const formulario = event.target;
    const dados = Object.fromEntries(new FormData(formulario));

    console.log("=== DADOS DO ALISTAMENTO (SIMULAÇÃO) ===");
    console.log(dados);

    alert("Simulação concluída! Abra o Console (F12) para ver todos os dados coletados.");
}

const formulario = document.getElementById("meuFormulario");
formulario.addEventListener("submit", pegarDadosFormulario);

function alterarValor(id, novoValor) {
    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.value = registrar(novoValor);
    } else {
        console.log("Elemento não encontrado: " + id);
    }
}

function registrar(novoValor) {
    console.log("valor inserido: " + novoValor);
    return novoValor;
}

function preencherExemplo() {
    alterarValor("nome", "Rafael Oliveira Santos");
    alterarValor("cpf", "123.456.789-00");
    alterarValor("rg", "12.345.678-9");
    alterarValor("nascimento", "2008-05-14");
    alterarValor("sexo", "masculino");
    alterarValor("estadoCivil", "solteiro");
    alterarValor("nacionalidade", "nato");
    alterarValor("naturalidade", "São Paulo - SP");
    alterarValor("nomeMae", "Maria Oliveira Santos");
    alterarValor("nomePai", "Carlos Eduardo Santos");
    alterarValor("email", "rafael.santos@exemplo.com");
    alterarValor("telefone", "(11) 98765-4321");
    alterarValor("cep", "01001-000");
    alterarValor("bairro", "Sé");
    alterarValor("endereco", "Praça da Sé");
    alterarValor("numero", "100");
    alterarValor("cidade", "São Paulo");
    alterarValor("uf", "SP");
    alterarValor("escolaridade", "medio_completo");
    alterarValor("situacao", "estudando");
    alterarValor("situacaoAlistamento", "geral");
    alterarValor("forca", "aeronautica");
    alterarValor("desejaServir", "nao");
    alterarValor("observacoes", "Nenhuma restrição médica declarada.");

    // Para checkbox, mudamos a propriedade .checked em vez de .value
    document.getElementById("declaracao").checked = true;
}