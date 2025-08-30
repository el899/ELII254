import React from "react";

export default function Dashboard({ sales }) {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4" style={{ color: '#00a8adff' }}>Sales Dashboard</h2>
      {sales.length === 0 ? (
        <p>No sales completed yet.</p>
      ) : (
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2">#</th>
              <th className="border px-2" style={{ color: '#4bddddff' }}>Items</th>
              <th className="border px-2" style={{ color: '#db4464ff' }}>Total</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale, i) => (
              <tr key={i}>
                <td className="border px-2">{i + 1}</td>
                <td className="border px-2">
                  {sale.items.map((item) => `${item.name} x${item.quantity}`).join(", ")}
                </td>
                <td className="border px-2">Ksh {sale.total}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}