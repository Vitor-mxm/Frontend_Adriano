const campoNome = document.getElementById("nome");
const botao = document.getElementById("enviar");
const reset = document.getElementById("resetar");
const mensagem = document.getElementById("mensagem");

function mostrarMensagem(){
const nome = campoNome.value;
if (nome==="") {
mensagem.textContent = "Digite seu nome!"
mensagem.style.color= "red"
}else{
    mensagem.textContent = "Bem vindo(a), "+nome+"!";
    mensagem.style.color =  "green";
}

}
function resetar(){

if (campoNome!="") {
    campoNome.value="";
    mensagem.textContent= "";
    mensagem.style.color = "";

}

}
botao.addEventListener("click",mostrarMensagem)
reset.addEventListener("click",resetar)