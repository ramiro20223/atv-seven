let form = document.getElementById("form");
let fila_espera = [];

let = resultado_espera = document.getElementById("resultado_espera");

form.addEventListener("submit", (evento)=>{
    evento.preventDefault();
    let nome = document.getElementById("nome").value;
    let tipo_atendimento = document.querySelector('input[name= "tipo_atendimento"]:checked').value;
    adicionar(nome, tipo_atendimento)
    listar();
});

function adicionar(nome_parametro, tipo_atendimento_parametro){
    if(tipo_atendimento_parametro == "prioridade"){
        fila_espera.unshift(nome_parametro);
    }else if(tipo_atendimento_parametro == "normal"){
        fila_espera.push(nome_parametro);
    }
};



function listar(){
    resultado_espera.innerHTML = "";
    for(let i = 0; i < fila_espera.length; i++){
        resultado_espera.innerHTML += `<div>
        Índice: ${i} - valor: ${fila_espera[i]}</p>
        <input type="button" onclick="editar(${i})" value="editar">
        <input type="button" onclick="deletarindice(${i})"value="excluir">
        <div/>`;
    }
}
function deletarindice(indice){
    console.log(indice);
    fila_espera.splice(indice, 1);
    listar();
}
function editar(indice){
    console.log(indice);
    fila_espera[indice] = prompt(`Digite o novo nome:`);
    listar();
}

function atende(parametro){
    fila_espera.splice(parametro);
    listar();
}

function naoEsperou(){
    fila_espera.pop();
    listar();
}
function excluir(posição){
    fila_espera.splice(posição, 1);
    listar();
}


