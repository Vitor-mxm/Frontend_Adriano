const nota1 = document.getElementById("nota1");
const nota2 = document.getElementById("nota2");

const calcular = document.getElementById("calcular");
const limpar = document.getElementById("limpar");
const situacao = document.getElementById("situacao");
const resultado = document.getElementById("resultado");

const formulario = document.getElementById("formulario");

formulario.addEventListener("submit",function media(event){
    
    event.preventDefault();
    if (nota1.value==="" || nota2.value===""){
        resultado.textContent = "Preencha todas as notas!";
        situacao.textContent = "";
        resultado.style.color = "red";
        return;
    }
    
    const valor1 = Number (nota1.value);
    const valor2 = Number (nota2.value);

if(valor1<0 || valor1 >100 || valor2<0 || valor2 >100) {
    
    resultado.textContent = "Informe notas de 0 a 100";
        situacao.textContent = "";
        resultado.style.color = "red";
        return;
}

    const media = (valor1+valor2)/2;
    resultado.textContent ="A média das notas é: "+media;
    if(media>=60) {
        situacao.textContent="Aprovado";
        situacao.style.color="green";
    }
    else if(media>=40){
        situacao.textContent="Recuperação";
        situacao.style.color="orange";
    }
    else{
        situacao.textContent="Reprovado";
        situacao.style.color="red";
    }
    

})
limpar.addEventListener("click", function limpar(){
// Do jeito grande ficaria que tambem funcionaria
//nota1="";
//nota2="";
//Porem com .reset() economizo em linhas de codigo pois ele ja limpa os campos do formulario sozinho
    formulario.reset();

situacao.textContent = "";
resultado.textContent = "Aguardando notas...";


})
