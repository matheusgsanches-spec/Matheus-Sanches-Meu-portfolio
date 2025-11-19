const lista = document.getElementById("lista-projetos");
const botao = document.getElementById("btn-add");
let contador = 1;


botao.addEventListener("click", () => {
const projeto = document.createElement("div");
projeto.textContent = `Projeto exemplo ${contador}`
lista.appendChild(projeto);
contador++;
});


const form = document.getElementById("form-contato");
const msg = document.getElementById("msg-retorno");


form.addEventListener("submit", (e) => {
e.preventDefault();
msg.textContent = "Mensagem enviada com sucesso!";
form.reset();
});