function csvToData() {
    fetch('BMO_data_chart.csv')
        .then(response => response.text())
        .then(data => {
            const rows = data.trim().split('\n')
            const headers = rows[0].split(';')
            const arrayobj = row.slice(1).map(row => {
                const values = row.split(';')
                let obj = {}
                headers.forEach((header,index)=>{
                    obj[header] = values[index]
                })
                return obj
            })

            console.log(arrayobj);
        });
}
csvToData()