function csvToData() {
    fetch('BMO_data_chart.csv')
        .then(response => response.text())
        .then(data => {
            const rows = data.split('\n')
            const headers = rows[0].split(';')
            const arrayobj = rows.slice(1).map(row => {
                const values = row.split(';')
                let obj = {}
                headers.forEach((header,index)=>{
                    obj[header] = values[index]
                })
                return obj
            })
            console.log(arrayobj)

            // Chart for top 10 café's with the highest kit-score
            function top10() {
                let sortedData = arrayobj.toSorted(function(a, b){
                    return Number(b.KIT_Score) - Number(a.KIT_Score)
                }) //Get the café's Kit-score from highest to lowest

                const ctx = document.querySelector('#bmo-charts').getContext('2d');
                const chart = new Chart(ctx,{
                    type: 'bar',
                    data:{
                        labels: sortedData.slice(0,10).map(obj => obj.Navn), // So it shows the name of the top 10 café's
                        datasets: [{
                            label: 'KIT-score',
                            data: sortedData.slice(0,10).map(obj => Number(obj.KIT_Score)), // So the data is based on the (top 10) café's KIT-score
                        }]
                    },
                    options: {
                        indexAxis: 'y'
                    }
                })
            }
            top10()

            // 2nd chart - shows the connection between price and quality
            function priceQuality(){
                const ctx = document.querySelector('#price-quality-chart').getContext('2d');
                const chart = new Chart(ctx,{
                    type: 'scatter',
                    data:{
                        datasets: [{
                            label: 'Difference between price and quality',
                            data: arrayobj.map(obj => ({
                                x: Number(obj.Pris_kit),
                                y: Number(obj.KIT_Score)
                            }))
                        }]
                    },
                    options: {
                        scales: {
                            x: {title: {
                                    display: true,
                                    text: 'KIT price (KR)'}},
                            y: {title: {
                                    display: true,
                                    text: 'KIT score'}}
                        }
                    }
                })
            }
            priceQuality()

            function average(){

            }
            average()
        })
}

csvToData()