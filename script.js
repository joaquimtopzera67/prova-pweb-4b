const form = document.getElementById("formulario");
const submit = document.getElementById("enviar");
const errorLog = document.getElementById("erro")
const sucessLog = document.getElementById("sucesso")
const nomeComp = document.getElementById("nomecomp");
const emailComp = document.getElementById("emailcomp");

form.addEventListener("submit", (evento) => {
    evento.preventDefault();
    
    if (nomeComp.value == "") {        
        errorLog.textContent = "ERRO: NOME";
        return
    } 
});