const ctx = document.getElementById('myChart').getContext('2d');
    new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: [
          "Service name 1",
          "Service name 2",
          "Service name 3",
          "Service name 4",
          "Service name 5",
          "Service name 6",
          "Other Services"
        ],
        datasets: [{
          data: [26.28, 20.74, 18.63, 17.15, 7.33, 6.79, 3.08],
          backgroundColor: [
            "#3B4CCA", // Blue
            "#9C27B0", // Purple
            "#009688", // Teal
            "#4CAF50", // Green
            "#FF9800", // Orange
            "#F44336", // Red
            "#9E9E9E"  // Gray
          ],
          borderWidth: 2,
        }]
      },
      options: {
        responsive: true,
        cutout: "70%",
        plugins: {
          legend: {
            position: "right",
            labels: {
              usePointStyle: true,
              pointStyle: "circle",
              padding: 15
            }
          },
          tooltip: {
            callbacks: {
              label: function (context) {
                return context.label + " - " + context.formattedValue + "%";
              }
            }
          }
        }
      }
    });