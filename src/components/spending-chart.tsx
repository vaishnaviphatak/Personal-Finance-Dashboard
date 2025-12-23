import { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Transaction } from '../types';

interface SpendingChartProps {
  transactions?: Transaction[];
}

export function SpendingChart({ transactions = [] }: SpendingChartProps) {
  const { filteredData, total } = useMemo(() => {
    // 1. Filter expenses
    const expenses = transactions.filter(t => t.type === 'expense');
    const totalExpenses = expenses.reduce((sum, t) => sum + Math.abs(t.amount), 0);

    // 2. Aggregate by Category
    const categoryMap: { [key: string]: number } = {};
    expenses.forEach(t => {
      const cat = t.category || "Uncategorized";
      categoryMap[cat] = (categoryMap[cat] || 0) + Math.abs(t.amount);
    });

    // 3. Transform to Chart Data
    // Define color palette mapping
    const colorMap: { [key: string]: string } = {
      "Housing": "#3b82f6", // blue-500
      "Food": "#22c55e", // green-500
      "Transportation": "#eab308", // yellow-500
      "Entertainment": "#ef4444", // red-500
      "Utilities": "#a855f7", // purple-500
      "Shopping": "#ec4899", // pink-500
      "Other": "#6b7280", // gray-500
    };

    const data = Object.keys(categoryMap).map(category => ({
      name: category,
      value: categoryMap[category],
      color: colorMap[category] || "#94a3b8" // Default slate-400
    }));

    // Sort by value descending
    data.sort((a, b) => b.value - a.value);

    return { filteredData: data, total: totalExpenses };
  }, [transactions]);

  // If no data, show a placeholder or empty state, but for preserving layout we show empty chart
  if (total === 0) {
    return (
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-gray-900 mb-4">Spending by Category</h3>
        <div className="h-64 flex items-center justify-center text-gray-400">
          No expenses recorded yet.
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <h3 className="text-gray-900 mb-4">Spending by Category</h3>

      <div className="flex items-center justify-center mb-6">
        <div className="relative w-48 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={filteredData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {filteredData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value: number) => [`$${value.toLocaleString()}`, 'Amount']}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <p className="text-gray-900 font-bold text-xl">${total.toLocaleString()}</p>
              <p className="text-gray-500 text-sm">Total</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {filteredData.map((item, index) => {
          const percentage = ((item.value / total) * 100).toFixed(1);

          return (
            <div key={index} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-gray-700">{item.name}</span>
              </div>
              <div className="text-right">
                <span className="text-gray-900 font-medium">${item.value.toLocaleString()}</span>
                <span className="text-gray-500 text-sm ml-2">({percentage}%)</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
