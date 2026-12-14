const menuButton = document.getElementById("menu-button")
const sidebar = document.getElementById("sidebar")

menuButton.addEventListener("click", () => {
    //When button is clicked toggle giving sidebar the class "open"
    sidebar.classList.toggle("open");
});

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

            // 1st Chart - Top 10 café's with the highest kit-score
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
                            label: 'Top 10 BMO-cafés KIT-score',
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
                let zeroPrice = arrayobj.filter(obj => Number(obj.Pris_kit) === 0)
                console.log(zeroPrice)

                const ctx = document.querySelector('#price-quality-chart').getContext('2d');
                const chart = new Chart(ctx,{
                    type: 'scatter',
                    data:{
                        datasets: [{
                            label: 'Forskellen på pris og kvalitet',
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

            // 3rd chart - Shows the average cost for buying bmo from the different cities
            function averageBMO(){
                let cities = arrayobj.map(obj => obj.By) // All the cities from every café
                let uniqueCities = [...new Set(cities)] // So the cities don't get repeated

                let averagePrice = uniqueCities.map(city =>{
                    let cafeInCity = arrayobj.filter(obj => obj.By === city) // finds the current city to calculate the price for that
                    let totalPrice = cafeInCity.reduce(function(a, b){
                        return a+Number(b.Pris_BMO)
                    },0) // Calculates the sum of that
                    return totalPrice/cafeInCity.length // Divides the sum with how many café's in that city
                })

                const ctx = document.querySelector('#average-BMO-city').getContext('2d');
                const chart = new Chart(ctx,{
                    type: 'bar',
                    data:{
                        labels: uniqueCities,
                        datasets: [{
                            label: 'Gennemsnittet af BMO i de forskellige byer',
                            data: averagePrice
                        }]
                    }
                })
            }
            averageBMO()

            // Table - shows their Excel table they made
            function showTable(){

                const headerRow = document.getElementById("table-header")

                for (let k = 0; k < headers.length; k++) { // Inner loop - Goes through every header for the 'headers' array
                    const head = document.createElement("th")
                    head.textContent = headers[k] // Takes the answer and puts it in the 'k' value
                    headerRow.appendChild(head)
                }

                for (let i = 0; i < arrayobj.length; i++){ // Outer loop - Goes through every row in the arrayobj
                    const rows = document.createElement("tr")

                for (let k = 0; k < headers.length; k++) {
                        const cells = document.createElement("td")
                        cells.textContent = arrayobj[i][headers[k]] // Finds the value in the arrayobj through the header[k] key and puts it in the <td>, that we created
                        rows.appendChild(cells)
                    }
                    document.getElementById("table-body").appendChild(rows)
                }
            }
            showTable()
        })
}

csvToData()