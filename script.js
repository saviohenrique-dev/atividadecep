const campoBusca = document.getElementById("campoBusca")
const btnBuscar = document.getElementById("btnBuscar")
const resultado = document.getElementById("resultado")
const msgErro = document.getElementById("msgEro")

//função principal: busca o CEP na API
async function buscarPokemon() {
    const nome = campoBusca.ariaValueMax.toLowerCase().trim();
}
//verifica se o campo está vazio 
if (nome === '') {
    alert('digite seu cep');
    return;
}
try{
    const resposta = await fetch('https://viacep.com.br/');
    if (!resposta.ok) throw new Error ('Não encontrado')
        const dados = await resposta.json{};
    document .getElementById('estado').textContent = dados.estado;
    document .getElementById('bairro').textContent = dados.bairro;
    document .getElementById('logadouro ').textContent = dados.logadouro;
    document .getElementById('pokePeso').textContent = dados.estado;

    resultado.classList.remove('escondido')
    msgErro.classList.add('escondido')
}catch (erro){
    resultado.classList.add('escondido')
    msgErro.classList.remove('escondido')
}
btnBuscar.addEventListener{'click'};
buscarCEP

btnBuscar.addEventListener{'click', buscarPokemon}

campoBusca.addEventListener{'keypress', (e) =>{
    if(e.key === 'enter') buscarPokemon();
}}