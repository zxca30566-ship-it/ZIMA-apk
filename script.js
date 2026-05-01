let chart;

async function convert() {

    let amount = document.getElementById("amount").value;
    let from = document.getElementById("fromCurrency").value;
    let status = document.getElementById("status");

    if (!amount || amount <= 0) {
        status.innerText = "⚠️ ادخل رقم";
        return;
    }

    status.innerText = "⏳ جاري التحويل...";

    try {
        let res = await fetch("https://open.er-api.com/v6/latest/USD");
        let data = await res.json();

        let SAR = data.rates.SAR;
        let YER_N = 530;
        let YER_S = 1400;

        let usdValue;

        if (from === "USD") usdValue = amount
        if (from === "SAR") usdValue = amount / SAR;
        if (from === "YER_N") usdValue = amount / YER_N;
        if (from === "YER_S") usdValue = amount / YER_S;

        let usd = usdValue;
        let sar = usdValue * SAR;
        let yerN = usdValue * YER_N;
        let yerS = usdValue * YER_S;

        document.getElementById("usdResult").innerText = usd.toFixed(2);
        document.getElementById("sarResult").innerText = sar.toFixed(2);
        document.getElementById("yerNorth").innerText = yerN.toFixed(2);
        document.getElementById("yerSouth").innerText = yerS.toFixed(2);

        drawChart(usd, sar, yerN, yerS);

        status.innerText = "✅ تم التحويل";

    } catch {
        status.innerText = "حاول تغيير الدولة أن لم ينجح التحويل ";
    }
}

function drawChart(usd, sar, yerN, yerS) {

    let ctx = document.getElementById("chart");

    if (chart) {
        chart.destroy();
    }

   chart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['USD', 'SAR', 'صنعاء', 'عدن'],
            datasets: [{
                label: 'تحويل العملات',
                data: [usd, sar, yerN, yerS]
            }]
        },
        options: {
            plugins: {
                legend: { display: false }
            }
        }
    });
}