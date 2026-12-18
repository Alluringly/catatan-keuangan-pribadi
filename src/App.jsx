import { useEffect, useState } from "react";
import TransactionForm from "./components/TransactionForm";
import SummaryCards from "./components/SummaryCards";
import "./App.css";

const STORAGE_KEY = "catatan-keuangan-data";

function loadInitialTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export default function App() {
  const [transactions, setTransactions] = useState(loadInitialTransactions);
  const [filter, setFilter] = useState("Semua");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  function handleAddTransaction(newTransaction) {
    setTransactions((prev) => [newTransaction, ...prev]);
  }

  function handleDeleteTransaction(id) {
    setTransactions((prev) => prev.filter((tx) => tx.id !== id));
  }

  const filteredTransactions = transactions.filter((tx) =>
    filter === "Semua" ? true : tx.type === filter,
  );

  return (
    <main className="container">
      <header className="header">
        <h1>Catatan Keuangan Pribadi</h1>
        <p>Pencatatan pemasukan, pengeluaran, dan saldo lokal</p>
      </header>

      <SummaryCards transactions={transactions} />
      <TransactionForm onAddTransaction={handleAddTransaction} />

      <section className="card">
        <div className="list-header">
          <h2>Riwayat Transaksi ({filteredTransactions.length})</h2>
          <div className="filter-group">
            {["Semua", "Pemasukan", "Pengeluaran"].map((item) => (
              <button
                key={item}
                type="button"
                className={filter === item ? "filter-btn active" : "filter-btn"}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {filteredTransactions.length === 0 ? (
          <p className="muted">Belum ada transaksi untuk filter ini.</p>
        ) : (
          <ul className="tx-list">
            {filteredTransactions.map((tx) => (
              <li key={tx.id} className="tx-item">
                <div>
                  <strong>{tx.title}</strong>
                  <div className="muted">
                    {tx.category} • {tx.date}
                  </div>
                </div>
                <div className="tx-actions">
                  <span
                    className={tx.type === "Pemasukan" ? "income" : "expense"}
                  >
                    {tx.type === "Pemasukan" ? "+" : "-"}{" "}
                    {formatRupiah(tx.amount)}
                  </span>
                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => handleDeleteTransaction(tx.id)}
                  >
                    Hapus
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
