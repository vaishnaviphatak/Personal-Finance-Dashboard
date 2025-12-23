import { X, DollarSign, Calendar, Tag, FileText } from "lucide-react";
import { useState } from "react";

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: "income" | "expense";
  onSubmit: (transaction: {
    type: "income" | "expense";
    amount: number;
    category: string;
    description: string;
    date: string;
  }) => void;
}

const incomeCategories = [
  "Salary",
  "Freelance",
  "Investment Returns",
  "Business Income",
  "Gift",
  "Bonus",
  "Other Income"
];

const expenseCategories = [
  "Housing",
  "Food",
  "Transportation",
  "Shopping",
  "Entertainment",
  "Healthcare",
  "Education",
  "Utilities",
  "Insurance",
  "Other Expense"
];

export function TransactionModal({ isOpen, onClose, type, onSubmit }: TransactionModalProps) {
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [errors, setErrors] = useState<{ amount?: string; category?: string; description?: string }>({});

  if (!isOpen) return null;

  const categories = type === "income" ? incomeCategories : expenseCategories;

  const validateForm = () => {
    const newErrors: { amount?: string; category?: string; description?: string } = {};

    if (!amount || parseFloat(amount) <= 0) {
      newErrors.amount = "Please enter a valid amount";
    }

    if (!category) {
      newErrors.category = "Please select a category";
    }

    if (!description.trim()) {
      newErrors.description = "Please enter a description";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSubmit({
        type,
        amount: parseFloat(amount),
        category,
        description,
        date
      });

      // Reset form
      setAmount("");
      setCategory("");
      setDescription("");
      setDate(new Date().toISOString().split('T')[0]);
      setErrors({});
      onClose();
    }
  };

  const handleClose = () => {
    setAmount("");
    setCategory("");
    setDescription("");
    setDate(new Date().toISOString().split('T')[0]);
    setErrors({});
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md relative">
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 text-gray-600" />
        </button>

        {/* Header */}
        <div className="p-8 pb-6">
          <div 
            className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
              type === "income" ? "bg-green-600" : "bg-red-600"
            }`}
          >
            <DollarSign className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-gray-900 mb-2">
            Add {type === "income" ? "Income" : "Expense"}
          </h2>
          <p className="text-gray-600">
            {type === "income" 
              ? "Record money you've received" 
              : "Track your spending and expenses"}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-8 pb-8">
          <div className="space-y-4">
            {/* Amount Field */}
            <div>
              <label className="block text-gray-700 mb-2">Amount</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="number"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                    type === "income" ? "focus:ring-green-500" : "focus:ring-red-500"
                  } ${errors.amount ? "border-red-500" : "border-gray-300"}`}
                />
              </div>
              {errors.amount && (
                <p className="text-red-500 text-sm mt-1">{errors.amount}</p>
              )}
            </div>

            {/* Category Field */}
            <div>
              <label className="block text-gray-700 mb-2">Category</label>
              <div className="relative">
                <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                    type === "income" ? "focus:ring-green-500" : "focus:ring-red-500"
                  } ${errors.category ? "border-red-500" : "border-gray-300"}`}
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
              {errors.category && (
                <p className="text-red-500 text-sm mt-1">{errors.category}</p>
              )}
            </div>

            {/* Description Field */}
            <div>
              <label className="block text-gray-700 mb-2">Description</label>
              <div className="relative">
                <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Enter details about this transaction..."
                  rows={3}
                  className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                    type === "income" ? "focus:ring-green-500" : "focus:ring-red-500"
                  } ${errors.description ? "border-red-500" : "border-gray-300"}`}
                />
              </div>
              {errors.description && (
                <p className="text-red-500 text-sm mt-1">{errors.description}</p>
              )}
            </div>

            {/* Date Field */}
            <div>
              <label className="block text-gray-700 mb-2">Date</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={`w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ${
                    type === "income" ? "focus:ring-green-500" : "focus:ring-red-500"
                  }`}
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className={`w-full text-white py-3 rounded-lg transition-colors mt-6 cursor-pointer ${
              type === "income" 
                ? "bg-green-600 hover:bg-green-700" 
                : "bg-red-600 hover:bg-red-700"
            }`}
          >
            Add {type === "income" ? "Income" : "Expense"}
          </button>

          {/* Cancel Button */}
          <button
            type="button"
            onClick={handleClose}
            className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors mt-3 cursor-pointer"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}
