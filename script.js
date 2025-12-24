const ctx = document.getElementById('trendChart');

new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        datasets: [{
            label: 'Emergency Alerts',
            data: [12, 18, 9, 15, 20],
            borderColor: 'red',
            borderWidth: 2,
            fill: false
        }]
    }
})