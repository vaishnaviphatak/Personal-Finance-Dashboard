import { Transaction } from "../types";

interface BudgetSummaryProps {
    transactions: Transaction[];
    totalBudget: number;
}

export function BudgetSummary({ transactions, totalBudget }: BudgetSummaryProps) {
    const totalSpent = transactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);

    const remaining = totalBudget - totalSpent;
    const isOverBudget = remaining < 0;

    return (
        <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h3 className="text-gray-900 mb-4">Budget Overview</h3>
            <p className="text-gray-600 mb-6">Track your total spending against your monthly budget limits.</p>

            <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <span className="text-blue-900">Total Budget</span>
                    <span className="text-blue-600 font-semibold">${totalBudget.toLocaleString()}</span>
                </div>

                <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                    <span className="text-green-900">Total Spent</span>
                    <span className="text-green-600 font-semibold">${totalSpent.toLocaleString()}</span>
                </div>

                <div className={`flex items-center justify-between p-4 rounded-lg border ${isOverBudget ? 'bg-red-50 border-red-200' : 'bg-gray-50 border-gray-200'
                    }`}>
                    <span className={isOverBudget ? 'text-red-900' : 'text-gray-700'}>
                        {isOverBudget ? 'Over Budget' : 'Remaining'}
                    </span>
                    <span className={`font-semibold ${isOverBudget ? 'text-red-600' : 'text-gray-900'}`}>
                        ${Math.abs(remaining).toLocaleString()}
                    </span>
                </div>
            </div>
        </div>
    );
}
