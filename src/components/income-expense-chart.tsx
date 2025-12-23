import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Transaction } from "../types";
import { useMemo } from "react";

interface IncomeExpenseChartProps {
  transactions?: Transaction[];
}

export function IncomeExpenseChart({ transactions = [] }: IncomeExpenseChartProps) {
  const chartData = useMemo(() => {
    const monthlyData: { [key: string]: { name: string; income: number; expense: number; order: number } } = {};

    transactions.forEach(transaction => {
      const date = new Date(transaction.date);
      const monthKey = `${date.getFullYear()}-${date.getMonth()}`; // Unique key for sorting
      const monthName = date.toLocaleString('default', { month: 'short' });

      if (!monthlyData[monthKey]) {
        monthlyData[monthKey] = {
          name: monthName,
          income: 0,
          expense: 0,
          order: date.getTime() // Use timestamp for approximate sorting
        };
      }

      if (transaction.type === 'income') {
        monthlyData[monthKey].income += transaction.amount;
      } else {
        monthlyData[monthKey].expense += Math.abs(transaction.amount);
      }
    });

    // Convert to array and sort by time
    const sortedData = Object.values(monthlyData).sort((a, b) => a.order - b.order);

    // If no data, show some empty months or placeholder
    if (sortedData.length === 0) {
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
      return months.map(m => ({ name: m, income: 0, expense: 0 }));
    }

    // Take last 6 months if there are too many
    return sortedData.slice(-6);
  }, [transactions]);

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm h-[400px] flex flex-col">
      <h3 className="text-gray-900 font-semibold mb-6">Income vs Expenses</h3>

      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={chartData}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12 }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12 }}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              cursor={{ fill: '#F3F4F6' }}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
            />
            <Legend
              iconType="circle"
              wrapperStyle={{ paddingTop: '20px' }}
            />
            <Bar
              dataKey="income"
              name="Income"
              fill="#22c55e"
              radius={[4, 4, 0, 0]}
              barSize={20}
            />
            <Bar
              dataKey="expense"
              name="Expenses"
              fill="#ef4444"
              radius={[4, 4, 0, 0]}
              barSize={20}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
