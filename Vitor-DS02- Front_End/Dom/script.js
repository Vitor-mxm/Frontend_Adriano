const quadrado1 = document.querySelector("#quadrado1")
const quadrado2 = document.querySelector("#quadrado2")
const botao = document.querySelector("#trocar")

let troca = false;

function trocarcores(){
if (troca === false) {

    quadrado1.style.backgroundColor ="blue";
    quadrado2.style.backgroundColor = "red";

    troca=true

}else{
    
    quadrado1.style.backgroundColor ="red";
    quadrado2.style.backgroundColor = "blue";

    troca=false
}
}
botao.addEventListener("click",trocarcores)