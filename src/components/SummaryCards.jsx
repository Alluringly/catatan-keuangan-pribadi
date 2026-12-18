import SummaryCards from './components/SummaryCards';

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function SummaryCards({ transactions }) {
  const totalIncome = transactions
    .filter((tx) => tx.type === "Pemasukan")
    .reduce((acc, tx) => acc + tx.amount, 0);

  const totalExpense = transactions
    .filter((tx) => tx.type === "Pengeluaran")
    .reduce((acc, tx) => acc + tx.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <section className="summary-grid">
      <div className="card summary-card">
        <span className="muted">Total Pemasukan</span>
        <strong className="income">{formatRupiah(totalIncome)}</strong>
      </div>
      <div className="card summary-card">
        <span className="muted">Total Pengeluaran</span>
        <strong className="expense">{formatRupiah(totalExpense)}</strong>
      </div>
      <div className="card summary-card">
        <span className="muted">Saldo Akhir</span>
        <strong>{formatRupiah(balance)}</strong>
      </div>
    </section>
  );
}
