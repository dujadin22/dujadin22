const marketData = [
  { coin: 'BTC', price: 97422.3, change: 2.84 },
  { coin: 'ETH', price: 5344.12, change: 1.92 },
  { coin: 'SOL', price: 281.74, change: -0.64 },
  { coin: 'BNB', price: 812.05, change: 0.38 },
  { coin: 'XRP', price: 1.28, change: -1.22 },
];

const table = document.getElementById('market-table');

const formatCurrency = (value) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value > 100 ? 2 : 4,
  }).format(value);

if (table) {
  marketData.forEach((item) => {
    const row = document.createElement('tr');
    const tagClass = item.change >= 0 ? 'tag-up' : 'tag-down';
    const sign = item.change >= 0 ? '+' : '';

    row.innerHTML = `
      <td><strong>${item.coin}</strong></td>
      <td>${formatCurrency(item.price)}</td>
      <td class="${tagClass}">${sign}${item.change.toFixed(2)}%</td>
    `;

    table.appendChild(row);
  });
}
