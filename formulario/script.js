function virarObjeto(event) {
  event.preventDefault();
  const formulario = event.target;
  const dadosObjeto = Object.fromEntries(new FormData(formulario));
  // Teste aqui
  console.log(dadosObjeto);
  console.log("Feedback enviado com sucesso!")
}

const formulario = document.getElementById("meuFormulario");
formulario.addEventListener("submit", virarObjeto);
// O addEventListener tá logo aqui ↑

function anonimato() {
    document.getElementById("nome").value = "Anônimo";
    document.getElementById("email").value = "anonimo@email.com";
    document.getElementById("telefone").value = "000000000";
    console.log("Valor alterado com sucesso!");
}
