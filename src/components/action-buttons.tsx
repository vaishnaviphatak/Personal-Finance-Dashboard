import { Plus, TrendingUp, TrendingDown } from "lucide-react";

interface ActionButtonsProps {
  onAddIncome: () => void;
  onAddExpense: () => void;
}

export function ActionButtons({ onAddIncome, onAddExpense }: ActionButtonsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
      {/* Add Income Button */}
      <button
        onClick={onAddIncome}
        className="bg-green-600 text-white px-6 py-4 rounded-xl hover:bg-green-700 transition-all shadow-lg hover:shadow-xl cursor-pointer group"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-green-500 p-2 rounded-lg group-hover:scale-110 transition-transform">
              <TrendingUp className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="font-semibold">Add Income</p>
              <p className="text-green-100 text-sm">Record money received</p>
            </div>
          </div>
          <Plus className="w-6 h-6" />
        </div>
      </button>

      {/* Add Expense Button */}
      <button
        onClick={onAddExpense}
        className="bg-red-600 text-white px-6 py-4 rounded-xl hover:bg-red-700 transition-all shadow-lg hover:shadow-xl cursor-pointer group"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-red-500 p-2 rounded-lg group-hover:scale-110 transition-transform">
              <TrendingDown className="w-6 h-6" />
            </div>
            <div className="text-left">
              <p className="font-semibold">Add Expense</p>
              <p className="text-red-100 text-sm">Track your spending</p>
            </div>
          </div>
          <Plus className="w-6 h-6" />
        </div>
      </button>
    </div>
  );
}
