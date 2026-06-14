let minhaLista = JSON.parse(localStorage.getItem("lista")) || [];

const resultadosDiv = document.getElementById("resultados");
const minhaListaDiv = document.getElementById("minhaLista");

function salvar() {
    localStorage.setItem("lista", JSON.stringify(minhaLista));
}

function buscar() {
    const texto = document.getElementById("busca").value.toLowerCase();
    resultadosDiv.innerHTML = "";
    if (texto === "") return;

    const filtrados = catalogoBase.filter(item => item.nome.toLowerCase().includes(texto));
    filtrados.forEach((item) => {
        resultadosDiv.innerHTML += `
            <div class="card">
                <img src="${item.imagem}">

                <div class="info">
                    <h3>${item.nome}</h3>
                    <p>${item.genero}</p>

                    <input type="number" min="0" max="10" placeholder="Nota 0-10" id="nota-${item.nome}">
                </div>

                <button class="add" onclick='adicionar("${item.nome}")'>
                    Adicionar
                </button>
            </div>
        `;
    });
}

function adicionar(nomeFilme) {
    const item = catalogoBase.find(f => f && f.nome === nomeFilme);
    const notaInput = document.getElementById(`nota-${nomeFilme}`);
    const nota = Number(notaInput.value);

    if (isNaN(nota) || nota < 0 || nota > 10) {
        alert("Digite uma nota entre 0 e 10.");
        return;
    }

    const jaExiste = minhaLista.some(f => f.nome === item.nome);
    if (jaExiste) {
        alert("Esse título já está na sua lista!");
        return;
    }

    minhaLista.push({...item, nota});
    salvar();
    renderMinhaLista();
}

function renderMinhaLista() {
    minhaListaDiv.innerHTML = "";

    minhaLista.forEach((item, i) => {
        minhaListaDiv.innerHTML += `
            <div class="card">
                <img src="${item.imagem}">

                <div class="info">
                    <h3>${item.nome}</h3>
                    <p>${item.genero}</p>

                    <p>Nota atual: ${item.nota}/10</p>

                    <input type="number" min="0" max="10" id="edit-${i}" placeholder="Nova nota">
                </div>

                <button onclick="atualizarNota(${i})">Salvar nota</button>
                <button onclick="remover(${i})">X</button>
            </div>
        `;
    });
}

function atualizarNota(index) {
    const novaNota = document.getElementById(`edit-${index}`).value;
    if (novaNota === "" || novaNota < 0 || novaNota > 10) {
        alert("Digite uma nota de 0 a 10");
        return;
    }

    minhaLista[index].nota = novaNota;
    salvar();
    renderMinhaLista();
}

function remover(index) {
    minhaLista.splice(index, 1);
    salvar();
    renderMinhaLista();
}

renderMinhaLista();