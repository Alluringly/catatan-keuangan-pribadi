import { useState } from "react";

const KATEGORI_DEFAULT = [
  "Umum",
  "Makan & Minum",
  "Transport",
  "Kuliah",
  "Gaji / Uang Saku",
  "Tagihan",
];

function getTodayDate() {
  return new Date().toISOString().slice(0, 10);
}

export default function TransactionForm({ onAddTransaction }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("Pengeluaran");
  const [category, setCategory] = useState("Umum");
  const [date, setDate] = useState(getTodayDate);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const numericAmount = Number(amount);

    if (!trimmedTitle) {
      setError("Judul transaksi wajib diisi.");
      return;
    }

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setError("Nominal harus lebih besar dari 0.");
      return;
    }

<<<<<<< HEAD
    onAddTransaction({
=======
    const newTransaction = {
>>>>>>> origin/fitur/filter-dan-hapus
      id: Date.now(),
      title: trimmedTitle,
      amount: numericAmount,
      type,
      category,
      date: date || getTodayDate(),
<<<<<<< HEAD
    });

=======
    };

    onAddTransaction(newTransaction);
>>>>>>> origin/fitur/filter-dan-hapus
    setTitle("");
    setAmount("");
    setError("");
  }

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <h2>Tambah Transaksi</h2>
<<<<<<< HEAD
=======

>>>>>>> origin/fitur/filter-dan-hapus
      {error && <p className="error-text">{error}</p>}

      <label>
        Judul / Keterangan
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Contoh: Makan siang / Uang saku"
        />
      </label>

      <label>
        Nominal (Rp)
        <input
          type="number"
          min="1"
          step="any"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="50000"
        />
      </label>

      <label>
        Tipe
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="Pemasukan">Pemasukan</option>
          <option value="Pengeluaran">Pengeluaran</option>
        </select>
      </label>

      <label>
        Kategori
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {KATEGORI_DEFAULT.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </label>

      <label>
        Tanggal
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </label>

      <button type="submit">Simpan Transaksi</button>
    </form>
  );
}
