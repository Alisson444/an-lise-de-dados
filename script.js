google.charts.load('current', {packages: ['corechart', 'table']});

// Simulação de dados (substitua com sua planilha ou base de dados real)
const dataSample = [
    {nome: "João", idade: "18-25", genero: "masculino", dias_atividade_fisica: 2, bebidas_acucaradas: 5},
    {nome: "Maria", idade: "26-35", genero: "feminino", dias_atividade_fisica: 1, bebidas_acucaradas: 3},
    {nome: "Pedro", idade: "36-45", genero: "masculino", dias_atividade_fisica: 3, bebidas_acucaradas: 4},
    {nome: "Ana", idade: "18-25", genero: "feminino", dias_atividade_fisica: 2, bebidas_acucaradas: 6},
    {nome: "Carlos", idade: "46+", genero: "masculino", dias_atividade_fisica: 4, bebidas_acucaradas: 2}
];

// Função para filtrar e desenhar gráficos
function drawCharts(filteredData) {
    // Preparando o gráfico de Atividade Física
    const activityData = filteredData.map(item => [item.nome, item.dias_atividade_fisica]);
    const activityDataTable = google.visualization.arrayToDataTable([
        ['Nome', 'Dias por semana'],
        ...activityData
    ]);

    const activityChart = new google.visualization.BarChart(document.getElementById('chart1'));
    activityChart.draw(activityDataTable, {
        title: 'Frequência de Atividade Física',
        hAxis: {title: 'Participantes'},
        vAxis: {title: 'Frequência (dias por semana)'},
        colors: ['#00ff88']
    });

    // Preparando o gráfico de Bebidas Açucaradas
    const drinksData = filteredData.map(item => [item.nome, item.bebidas_acucaradas]);
    const drinksDataTable = google.visualization.arrayToDataTable([
        ['Nome', 'Bebidas Açucaradas'],
        ...drinksData
    ]);

    const drinksChart = new google.visualization.PieChart(document.getElementById('chart2'));
    drinksChart.draw(drinksDataTable, {
        title: 'Consumo de Bebidas Açucaradas por Semana',
        slices: {0: {offset: 0.1}, 1: {offset: 0.1}},
        colors: ['#00c6ff', '#0072ff']
    });

    // Criando uma tabela com os dados
    const table = new google.visualization.Table(document.getElementById('table_div'));
    const tableData = google.visualization.arrayToDataTable([
        ['Nome', 'Idade', 'Gênero', 'Dias de Atividade Física', 'Bebidas Açucaradas'],
        ...filteredData.map(item => [item.nome, item.idade, item.genero, item.dias_atividade_fisica, item.bebidas_acucaradas])
   
