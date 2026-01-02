const plans = [
    { title: "100", pricePoints: "23,750", priceDinar: "25,000", profit: "3,000" },
    { title: "400", pricePoints: "95,000", priceDinar: "100,000", profit: "12,000" },
    { title: "2,000", pricePoints: "475,000", priceDinar: "500,000", profit: "60,000" },
    { title: "3,000", pricePoints: "712,500", priceDinar: "750,000", profit: "90,000" },
    { title: "4,000", pricePoints: "950,000", priceDinar: "1,000,000", profit: "120,000" },
    { title: "12,000", pricePoints: "2,850,000", priceDinar: "3,000,000", profit: "360,000" },
    { title: "20,000", pricePoints: "4,750,000", priceDinar: "5,000,000", profit: "600,000" },
    { title: "40,000", pricePoints: "9,500,000", priceDinar: "10,000,000", profit: "1,200,000" },
    { title: "80,000", pricePoints: "19,000,000", priceDinar: "20,000,000", profit: "2,400,000" },
    { title: "120,000", pricePoints: "28,500,000", priceDinar: "30,000,000", profit: "3,600,000" },
];

const container = document.getElementById('plans-grid');

plans.forEach(plan => {
    const cardHTML = `
        <div class="card-wrapper">
            <div class="card">
                <div class="plan-title">خطة ${plan.title}</div>
                <div class="plan-details">
                    <div class="detail-row">
                        <span class="detail-label">السعر بالنقاط </span>
                        <span class="detail-value">${plan.pricePoints}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">السعر بالدينار IQD</span>
                        <span class="detail-value">${plan.priceDinar}</span>
                    </div>
                    <div class="detail-row">
                        <span class="detail-label">الربح الشهري IQD</span>
                        <span class="detail-value">${plan.profit}</span>
                    </div>
                 </div>
            </div>
        </div>
    `;
    container.innerHTML += cardHTML;
});
