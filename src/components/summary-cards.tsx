import { DollarSign, TrendingUp, TrendingDown, PiggyBank } from "lucide-react";
import { Transaction } from "../types";

interface SummaryCardsProps {
  transactions?: Transaction[];
}

export function SummaryCards({ transactions = [] }: SummaryCardsProps) {
  // Calculate totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const savings = totalIncome - totalExpenses;

  // Simulated starting balance to match the prototype look
  const startingBalance = 20300;
  const totalBalance = startingBalance + savings;

  const summaryData = [
    {
      title: "Total Balance",
      value: `$${totalBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: "+12.5%",
      trend: "up",
      icon: DollarSign,
      bgColor: "bg-blue-500",
    },
    {
      title: "Income",
      value: `$${totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: "+8.2%",
      trend: "up",
      icon: TrendingUp,
      bgColor: "bg-green-500",
    },
    {
      title: "Expenses",
      value: `$${totalExpenses.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: "-3.1%",
      trend: "down",
      icon: TrendingDown,
      bgColor: "bg-red-500",
    },
    {
      title: "Savings",
      value: `$${savings.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
      change: "+18.4%",
      trend: "up",
      icon: PiggyBank,
      bgColor: "bg-purple-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {summaryData.map((item, index) => (
        <div
          key={index}
          className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`${item.bgColor} p-3 rounded-lg`}>
              <item.icon className="w-6 h-6 text-white" />
            </div>
            <span
              className={`text-sm ${item.trend === "up" ? "text-green-600" : "text-red-600"
                }`}
            >
              {item.change}
            </span>
          </div>
          <p className="text-gray-600 text-sm mb-1">{item.title}</p>
          <p className="text-gray-900 font-semibold text-2xl">{item.value}</p>
        </div>
      ))}
    </div>
  );
}
