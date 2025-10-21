document.getElementById('saveBtn').addEventListener('click', function() {
    // Obter as respostas
    const atividadeFisica = document.getElementById('atividade-fisica').value;
    const frutasBebidas = document.getElementById('frutas-bebidas').value;
    const relacaoAtividade = document.getElementById('relacao-atividade').value;
    const padroesSono = document.getElementById('padrões-sono').value;

    // Salvar no localStorage
    localStorage.setItem('atividade_fisica', atividadeFisica);
    localStorage.setItem('frutas_bebidas', frutasBebidas);
    localStorage.setItem('relacao_atividade', relacaoAtividade);
    localStorage.setItem('padroes_sono', padroesSono);

    alert('Respostas salvas com sucesso!');
});

// Carregar respostas salvas (se houver)
window.onload = function() {
    if (localStorage.getItem('atividade_fisica')) {
        document.getElementById('atividade-fisica').value = localStorage.getItem('atividade_fisica');
    }
    if (localStorage.getItem('frutas_bebidas')) {
        document.getElementById('frutas-bebidas').value = localStorage.getItem('frutas_bebidas');
    }
    if (localStorage.getItem('relacao_atividade')) {
        document.getElementById('relacao-atividade').value = localStorage.getItem('relacao_atividade');
    }
    if (localStorage.getItem('padroes_sono')) {
        document.getElementById('padrões-sono').value = localStorage.getItem('padroes_sono');
    }
};
