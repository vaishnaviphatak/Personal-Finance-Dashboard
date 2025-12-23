import { Transaction } from "../types";

interface BudgetProgressProps {
  transactions?: Transaction[];
  budgets?: { category: string; limit: number; color: string }[];
}

const defaultBudgets = [
  { category: "Housing", limit: 1200, color: "bg-blue-500" },
  { category: "Food", limit: 800, color: "bg-green-500" },
  { category: "Transportation", limit: 500, color: "bg-yellow-500" },
  { category: "Entertainment", limit: 300, color: "bg-red-500" },
  { category: "Shopping", limit: 600, color: "bg-purple-500" },
];

export function BudgetProgress({ transactions = [], budgets = defaultBudgets }: BudgetProgressProps) {

  const calculateSpent = (category: string) => {
    return transactions
      .filter(t => t.type === 'expense' && t.category === category)
      .reduce((sum, t) => sum + Math.abs(t.amount), 0);
  };

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <h3 className="text-gray-900 mb-4">Category Breakdown</h3>

      <div className="space-y-6">
        {budgets.map((budget, index) => {
          const spent = calculateSpent(budget.category);
          const percentage = (spent / budget.limit) * 100;
          const isOverBudget = percentage > 100;

          return (
            <div key={index}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-700 font-medium">{budget.category}</span>
                <span className={`text-sm ${isOverBudget ? "text-red-600 font-medium" : "text-gray-600"
                  }`}>
                  ${spent.toLocaleString()} <span className="text-gray-400">/ ${budget.limit.toLocaleString()}</span>
                </span>
              </div>

              <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-3 rounded-full transition-all duration-500 ${isOverBudget ? "bg-red-500" : budget.color
                    }`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                />
              </div>

              {isOverBudget && (
                <p className="text-red-600 text-xs mt-1 font-medium">
                  Over budget by ${(spent - budget.limit).toLocaleString()}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
