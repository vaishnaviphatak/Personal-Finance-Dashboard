import { ShoppingBag, Coffee, Home, Car, Utensils, Film, DollarSign, TrendingUp, Briefcase, Gift, CreditCard, Tag, Trash2 } from "lucide-react";
import { Transaction } from "../types";

interface RecentTransactionsProps {
  userTransactions: Transaction[];
  onDelete: (id: string | number) => void;
}

// Helper function to get icon for category
const getCategoryIcon = (category: string, type: string) => {
  const iconMap: { [key: string]: any } = {
    "Shopping": ShoppingBag,
    "Food": Utensils,
    "Housing": Home,
    "Transportation": Car,
    "Entertainment": Film,
    "Salary": Briefcase,
    "Freelance": DollarSign,
    "Investment Returns": TrendingUp,
    "Business Income": Briefcase,
    "Gift": Gift,
    "Bonus": Gift,
    "Healthcare": CreditCard,
    "Education": Tag,
    "Utilities": Home,
    "Insurance": CreditCard,
  };

  return iconMap[category] || (type === "income" ? TrendingUp : Tag);
};

// Helper function to format date
const formatDate = (dateString: string) => {
  // Check if dateString looks like "Dec 3, 2025" (already formatted)
  if (dateString.includes(',')) return dateString;

  const date = new Date(dateString);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[date.getMonth()]} ${date.getDate() + 1}, ${date.getFullYear()}`;
};

export function RecentTransactions({ userTransactions, onDelete }: RecentTransactionsProps) {
  // Combine user transactions with default transactions
  const allTransactions = userTransactions.map((transaction) => ({
    ...transaction,
    icon: getCategoryIcon(transaction.category, transaction.type),
    formattedDate: formatDate(transaction.date)
  }));

  return (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-gray-900">Recent Transactions</h3>
        <button className="text-blue-600 text-sm hover:underline cursor-pointer">View All</button>
      </div>

      <div className="space-y-3">
        {allTransactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors group"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${transaction.type === "income" ? "bg-green-100" : "bg-gray-100"
                }`}>
                <transaction.icon className={`w-5 h-5 ${transaction.type === "income" ? "text-green-600" : "text-gray-600"
                  }`} />
              </div>
              <div>
                <p className="text-gray-900">{transaction.description}</p>
                <p className="text-gray-500 text-sm">{transaction.formattedDate}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className={`${transaction.type === "income" ? "text-green-600" : "text-gray-900"
                  }`}>
                  {transaction.type === "income" ? "+" : ""}${Math.abs(transaction.amount).toFixed(2)}
                </p>
                <p className="text-gray-500 text-sm">{transaction.category}</p>
              </div>
              <button
                onClick={() => onDelete(transaction.id)}
                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                title="Delete Transaction"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {allTransactions.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No recent transactions found.
          </div>
        )}
      </div>
    </div>
  );
}