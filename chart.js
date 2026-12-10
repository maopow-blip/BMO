function csvToData() {
    fetch('BMO_data_chart.csv')
        .then(response => response.text())
        .then(data => {
            console.log(data);
        });
}
csvToData()