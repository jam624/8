import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend, Filler } from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Tooltip, Legend, Filler);

const baseOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
};

export function LineChart({ labels, data, label = '', color = '#008753', height = 260, showLegend = false, fill = true }) {
  return (
    <div className="chart-box" style={{ height }}>
      <Line
        data={{
          labels,
          datasets: [{
            label, data, borderColor: color, backgroundColor: color + '22',
            tension: 0.35, fill, pointRadius: 3, pointBackgroundColor: color,
          }],
        }}
        options={{ ...baseOptions, plugins: { legend: { display: showLegend } } }}
      />
    </div>
  );
}

export function BarChart({ labels, datasets, height = 260, showLegend = false, stacked = false }) {
  return (
    <div className="chart-box" style={{ height }}>
      <Bar
        data={{ labels, datasets }}
        options={{
          ...baseOptions,
          plugins: { legend: { display: showLegend } },
          scales: { x: { stacked }, y: { stacked } },
        }}
      />
    </div>
  );
}

export function DoughnutChart({ labels, data, colors, height = 240, showLegend = true }) {
  return (
    <div className="chart-box" style={{ height }}>
      <Doughnut
        data={{ labels, datasets: [{ data, backgroundColor: colors, borderWidth: 0 }] }}
        options={{ ...baseOptions, cutout: '68%', plugins: { legend: { display: showLegend, position: 'bottom', labels: { boxWidth: 10, padding: 12, font: { size: 11 } } } } }}
      />
    </div>
  );
}
