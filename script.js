google.charts.load('current', {packages: ['corechart', 'table']});

function drawCharts() {
    const queryString = encodeURIComponent('SELECT A, B, C, D, E');
    const query = new google.visualization.Query('https://docs.google.com/spreadsheets/d/e/2PACX-1vResfZtKfATsuGT-EgsyFoPaezv8XxIBx_PRpQRd-U3-uyIG2bQzA_-zmp9QEUhz2S6361yOTzsf6h9/pub?gid=373547015&single=true&output=csv&query=' + queryString);

    query.send(function(response) {
        if (response.isError()) {
            alert('Erro ao consultar os dados da planilha');
            return;
        }

        const data = response.getDataTable();

        // Gráfico de Frequência de Atividade Física
        const chart1 = new google.visualization.BarChart(document.getElementById('chart1'));
        chart1.draw(data, {
            title: 'Frequência de Atividade Física',
            hAxis: {title: 'Participantes'},
            vAxis: {title: 'Frequência (dias por semana)'}
        });

        // Gráfico de Consumo de Bebidas Açucaradas
        const chart2 = new google.visualization.PieChart(document.getElementById('chart2'));
        chart2.draw(data, {
            title: 'Consumo de Bebidas Açucaradas por Semana',
            slices: {
                0: {offset: 0.1},
                1: {offset: 0.1},
                2: {offset: 0.1}
            }
        });

        // Tabela de dados
        const table = new google.visualization.Table(document.getElementById('table_div'));
        table.draw(data, {showRowNumber: true, width: '100%', height: '100%'});
    });
}

google.charts.setOnLoadCallback(drawCharts);

// Filtros
document.getElementById('age-group').addEventListener('change', function() {
    drawCharts();
});

document.getElementById('gender').addEventListener('change', function() {
    drawCharts();
});
