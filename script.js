google.charts.load('current', {packages: ['corechart', 'table']});

// Função para carregar os dados da planilha
function loadData() {
    // Substitua pela URL do seu arquivo CSV ou JSON
    const url = "https://docs.google.com/spreadsheets/d/e/2PACX-1vResfZtKfATsuGT-EgsyFoPaezv8XxIBx_PRpQRd-U3-uyIG2bQzA_-zmp9QEUhz2S6361yOTzsf6h9/pub?gid=373547015&single=true&output=csv";
    return fetch(url)
        .then(response => response.text())
        .then(csv => Papa.parse(csv, {header: true, skipEmptyLines: true}).data);  // Usando PapaParse para interpretar CSV
}

// Função para desenhar os gráficos com os dados filtrados
function drawCharts(data) {
    // Filtros
    const ageGroup = document.getElementById("age-group").value;
    const gender = document.getElementById("gender").value;

    // Filtrando os dados
    const filteredData = data.filter(item => {
        const matchAge = (ageGroup === "todos" || item.idade === ageGroup);
        const matchGender = (gender === "todos" || item.genero === gender);
        return matchAge && matchGender;
    });

    // Preparando os dados para o gráfico de atividade física
    const activityData = filteredData.map(item => [item.nome, parseInt(item.dias_atividade_fisica)]);
    const activityDataTable = google.visualization.arrayToDataTable([
        ['Nome', 'Dias por semana'],
        ...activityData
    ]);

    // Desenhando o gráfico de Atividade Física
    const activityChart = new google.visualization.BarChart(document.getElementById('chart1'));
    activityChart.draw(activityDataTable, {
        title: 'Frequência de Atividade Física',
        hAxis: {title: 'Participantes'},
        vAxis: {title: 'Frequência (dias por semana)'}
    });

    // Preparando os dados para o gráfico de bebidas açucaradas
    const drinksData = filteredData.map(item => [item.nome, parseInt(item.bebidas_acucaradas)]);
    const drinksDataTable = google.visualization.arrayToDataTable([
        ['Nome', 'Bebidas Açucaradas'],
        ...drinksData
    ]);

    // Desenhando o gráfico de Bebidas Açucaradas
    const drinksChart = new google.visualization.PieChart(document.getElementById('chart2'));
    drinksChart.draw(drinksDataTable, {
        title: 'Consumo de Bebidas Açucaradas por Semana'
    });

    // Criando uma tabela com os dados filtrados
    const table = new google.visualization.Table(document.getElementById('table_div'));
    const tableData = google.visualization.arrayToDataTable([
        ['Nome', 'Idade', 'Gênero', 'Dias de Atividade Física', 'Bebidas Açucaradas'],
        ...filteredData.map(item => [item.nome, item.idade, item.genero, item.dias_atividade_fisica, item.bebidas_acucaradas])
    ]);
    table.draw(tableData, {showRowNumber: true, width: '100%', height: '100%'});
}

// Função que será chamada quando os filtros forem alterados
function onFilterChange() {
    loadData().then(drawCharts);
}

// Adicionando os eventos para os filtros
document.getElementById('age-group').addEventListener('change', onFilterChange);
document.getElementById('gender').addEventListener('change', onFilterChange);

// Inicializando a página com os dados
google.charts.setOnLoadCallback(function() {
    loadData().then(drawCharts);
});
