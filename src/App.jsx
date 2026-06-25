import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import { transactions } from "./data/transactions";
import "./App.css";

function App() {
  const [filter, setFilter] = useState("todos");

  const filteredTransactions =
    filter === "todos"
      ? transactions
      : transactions.filter((item) => item.type === filter);

  const totalEntrada = transactions
    .filter((item) => item.type === "entrada")
    .reduce((acc, item) => acc + item.amount, 0);

  const totalSaida = transactions
    .filter((item) => item.type === "saida")
    .reduce((acc, item) => acc + item.amount, 0);

  const saldo = totalEntrada - totalSaida;

  const gastosPorCategoria = transactions
    .filter((item) => item.type === "saida")
    .reduce((acc, item) => {
      const categoria = acc.find((cat) => cat.name === item.category);

      if (categoria) {
        categoria.value += item.amount;
      } else {
        acc.push({
          name: item.category,
          value: item.amount,
        });
      }

      return acc;
    }, []);

  const entradaSaidaData = [
    {
      name: "Entradas",
      valor: totalEntrada,
    },
    {
      name: "Saídas",
      valor: totalSaida,
    },
  ];

  function exportCSV() {
    const header = "Título,Categoria,Tipo,Valor,Data\n";

    const rows = transactions
      .map(
        (item) =>
          `${item.title},${item.category},${item.type},${item.amount},${item.date}`
      )
      .join("\n");

    const csv = header + rows;

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "relatorio-financeiro.csv";
    link.click();
  }

  return (
    <div className="container">
      <header>
        <div>
          <h1>Dashboard de Finanças</h1>
          <p>Controle suas entradas, saídas e categorias de gastos.</p>
        </div>

        <button onClick={exportCSV}>Exportar CSV</button>
      </header>

      <section className="cards">
        <div className="card entrada">
          <span>Entradas</span>
          <strong>R$ {totalEntrada.toFixed(2)}</strong>
        </div>

        <div className="card saida">
          <span>Saídas</span>
          <strong>R$ {totalSaida.toFixed(2)}</strong>
        </div>

        <div className="card saldo">
          <span>Saldo</span>
          <strong>R$ {saldo.toFixed(2)}</strong>
        </div>
      </section>

      <section className="charts">
        <div className="chart-card">
          <h2>Entradas x Saídas</h2>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={entradaSaidaData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="valor" fill="#22c55e" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h2>Gastos por Categoria</h2>

          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie
                data={gastosPorCategoria}
                dataKey="value"
                nameKey="name"
                outerRadius={90}
                label
              >
                {gastosPorCategoria.map((_, index) => (
                  <Cell
  key={index}
  fill={["#22c55e", "#38bdf8", "#f59e0b", "#ef4444", "#a855f7", "#14b8a6"][index]}
/>
                ))}
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="transactions">
        <div className="transactions-header">
          <h2>Transações</h2>

          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="todos">Todos</option>
            <option value="entrada">Entradas</option>
            <option value="saida">Saídas</option>
          </select>
        </div>

        <div className="table">
          <div className="table-row table-head">
            <span>Título</span>
            <span>Categoria</span>
            <span>Tipo</span>
            <span>Valor</span>
            <span>Data</span>
          </div>

          {filteredTransactions.map((item) => (
            <div className="table-row" key={item.id}>
              <span>{item.title}</span>
              <span>{item.category}</span>
              <span className={item.type}>{item.type}</span>
              <span>R$ {item.amount.toFixed(2)}</span>
              <span>{item.date}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;