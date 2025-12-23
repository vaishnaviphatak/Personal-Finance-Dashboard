import { TrendingUp, TrendingDown, Calendar, Target, AlertCircle, CheckCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Transaction } from "../types";
import { useMemo } from "react";

interface AnalyticsProps {
  transactions?: Transaction[];
}

export function Analytics({ transactions = [] }: AnalyticsProps) {

  const { monthlyTrends, insights, categoryComparison, monthlySavings, avgGrowth } = useMemo(() => {
    // 1. Process Monthly Trends
    const monthlyData: { [key: string]: { month: string; income: number; expenses: number; savings: number; order: number } } = {};

    transactions.forEach(t => {
      const date = new Date(t.date);
      const key = `${date.getFullYear()}-${date.getMonth()}`;
      const monthName = date.toLocaleString('default', { month: 'short' });

      if (!monthlyData[key]) {
        monthlyData[key] = { month: monthName, income: 0, expenses: 0, savings: 0, order: date.getTime() };
      }

      if (t.type === 'income') {
        monthlyData[key].income += t.amount;
      } else {
        monthlyData[key].expenses += Math.abs(t.amount);
      }
      monthlyData[key].savings = monthlyData[key].income - monthlyData[key].expenses;
    });

    const sortedMonths = Object.values(monthlyData).sort((a, b) => a.order - b.order);
    const trends = sortedMonths.slice(-6);

    // Fill with default data if empty (for prototype look)
    const finalTrends = trends.length > 0 ? trends : [
      { month: "Jan", income: 0, expenses: 0, savings: 0 },
      { month: "Feb", income: 0, expenses: 0, savings: 0 },
      { month: "Mar", income: 0, expenses: 0, savings: 0 },
      { month: "Apr", income: 0, expenses: 0, savings: 0 },
      { month: "May", income: 0, expenses: 0, savings: 0 },
      { month: "Jun", income: 0, expenses: 0, savings: 0 },
    ];

    // 2. Generate Insights
    const currentMonthData = sortedMonths[sortedMonths.length - 1] || { income: 0, expenses: 0, savings: 0 };
    const prevMonthData = sortedMonths[sortedMonths.length - 2] || { income: 0, expenses: 0, savings: 0 };

    const generatedInsights = [];

    // Savings Rate Insight
    const savingsRate = currentMonthData.income > 0 ? (currentMonthData.savings / currentMonthData.income) * 100 : 0;
    if (savingsRate > 20) {
      generatedInsights.push({
        type: "positive",
        title: "Great Savings Rate",
        description: `You saved ${savingsRate.toFixed(0)}% of your income this month.`,
        icon: CheckCircle,
      });
    }

    // Income Growth Insight
    if (currentMonthData.income > prevMonthData.income && prevMonthData.income > 0) {
      const growth = ((currentMonthData.income - prevMonthData.income) / prevMonthData.income) * 100;
      generatedInsights.push({
        type: "positive",
        title: "Income Growth",
        description: `Your income increased by ${growth.toFixed(1)}% compared to last month.`,
        icon: TrendingUp,
      });
    }

    // High Spending Warning (Simplified logic)
    if (currentMonthData.expenses > currentMonthData.income && currentMonthData.income > 0) {
      generatedInsights.push({
        type: "warning",
        title: "High Spending",
        description: "Your expenses exceeded your income this month.",
        icon: AlertCircle,
      });
    }

    // Default/Placeholder insights if we don't have enough data
    if (generatedInsights.length === 0) {
      generatedInsights.push({
        type: "neutral",
        title: "Track Your Spending",
        description: "Add more income and expenses to see detailed insights.",
        icon: Calendar,
      });
    }

    // 3. Category Comparison (Current Month vs Previous Month)
    // Simplified: Just showing current month spending against fixed budgets for now to match UI
    const categories = ["Housing", "Food", "Transportation", "Entertainment", "Shopping"];
    const budgetLimits: { [key: string]: number } = { "Housing": 1200, "Food": 800, "Transportation": 500, "Entertainment": 300, "Shopping": 600 };

    const currentMonthTransactions = transactions.filter(t => {
      const d = new Date(t.date);
      const curr = new Date(); // In real app, consider "current" as the last available data month
      // For prototype, let's just use all time aggregation per category for simplicity or filter by current month if "transactions" date is reliable.
      // Let's assume the user wants to see "Current Month" stats.
      return d.getMonth() === new Date().getMonth() && d.getFullYear() === new Date().getFullYear();
    });

    const prevMonthTransactions = transactions.filter(t => {
      const d = new Date(t.date);
      const curr = new Date();
      return d.getMonth() === curr.getMonth() - 1 && d.getFullYear() === curr.getFullYear();
    });

    const comparisonData = categories.map(cat => {
      const current = currentMonthTransactions.filter(t => t.category === cat && t.type === 'expense').reduce((sum, t) => sum + Math.abs(t.amount), 0);
      const previous = prevMonthTransactions.filter(t => t.category === cat && t.type === 'expense').reduce((sum, t) => sum + Math.abs(t.amount), 0);
      return {
        category: cat,
        current,
        previous,
        budget: budgetLimits[cat] || 500
      };
    });

    return {
      monthlyTrends: finalTrends,
      insights: generatedInsights,
      categoryComparison: comparisonData,
      monthlySavings: currentMonthData.savings,
      avgGrowth: currentMonthData.income > prevMonthData.income && prevMonthData.income > 0
        ? ((currentMonthData.income - prevMonthData.income) / prevMonthData.income) * 100
        : 0
    };

  }, [transactions]);

  const goals = [
    { name: "Emergency Fund", current: 8500, target: 15000, color: "bg-blue-500" },
    { name: "Vacation Savings", current: 2400, target: 5000, color: "bg-green-500" },
    { name: "New Car Down Payment", current: 5200, target: 10000, color: "bg-purple-500" },
  ];

  return (
    <div className="space-y-6">
      {/* Header with Image */}
      <div className="bg-white rounded-lg overflow-hidden border border-gray-200">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-8 flex flex-col justify-center">
            <h2 className="text-gray-900 mb-2">Financial Analytics</h2>
            <p className="text-gray-600 mb-6">Detailed insights and trends to help you make informed financial decisions and reach your goals faster.</p>
            <div className="flex gap-4">
              <div className="flex-1 bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="text-green-900">Monthly Savings</p>
                <p className="text-green-600 font-semibold">${monthlySavings.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}</p>
              </div>
              <div className="flex-1 bg-blue-50 p-4 rounded-lg border border-blue-200">
                <p className="text-blue-900">Avg. Growth</p>
                <p className="text-blue-600 font-semibold">{avgGrowth > 0 ? '+' : ''}{avgGrowth.toFixed(1)}%</p>
              </div>
            </div>
          </div>
          <div className="relative h-64 lg:h-auto">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1736751035793-353baaa416cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGFuYWx5dGljcyUyMGNoYXJ0fGVufDF8fHx8MTc2NDgzMDcyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Business analytics and charts"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Key Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, index) => (
          <div
            key={index}
            className={`bg-white rounded-lg p-4 border-l-4 ${insight.type === "positive"
                ? "border-green-500"
                : insight.type === "warning"
                  ? "border-yellow-500"
                  : "border-blue-500"
              }`}
          >
            <div className="flex items-start gap-3">
              <div
                className={`p-2 rounded-lg ${insight.type === "positive"
                    ? "bg-green-100"
                    : insight.type === "warning"
                      ? "bg-yellow-100"
                      : "bg-blue-100"
                  }`}
              >
                <insight.icon
                  className={`w-5 h-5 ${insight.type === "positive"
                      ? "text-green-600"
                      : insight.type === "warning"
                        ? "text-yellow-600"
                        : "text-blue-600"
                    }`}
                />
              </div>
              <div className="flex-1">
                <h4 className="text-gray-900 mb-1">{insight.title}</h4>
                <p className="text-gray-600 text-sm">{insight.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Spending Trends */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-gray-900 mb-4">6-Month Trend Analysis</h3>

        <div className="space-y-4">
          {monthlyTrends.map((month, index) => {
            const maxValue = Math.max(...monthlyTrends.map(m => Math.max(m.income, m.expenses))) || 1; // Avoid divide by zero
            const incomeWidth = (month.income / maxValue) * 100;
            const expenseWidth = (month.expenses / maxValue) * 100;

            return (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-700 w-12">{month.month}</span>
                  <div className="flex-1 mx-4">
                    <div className="relative h-8 bg-gray-100 rounded-lg overflow-hidden">
                      <div
                        className="absolute h-full bg-green-500 transition-all"
                        style={{ width: `${incomeWidth}%` }}
                      />
                      <div
                        className="absolute h-full bg-red-500 opacity-70 transition-all"
                        style={{ width: `${expenseWidth}%` }}
                      />
                    </div>
                  </div>
                  <div className="text-right w-32">
                    <p className="text-gray-900 text-sm">
                      Saved: ${month.savings.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-6 mt-6 pt-6 border-t border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded" />
            <span className="text-gray-600 text-sm">Income</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded" />
            <span className="text-gray-600 text-sm">Expenses</span>
          </div>
        </div>
      </div>

      {/* Category Comparison */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="text-gray-900 mb-4">Category Comparison (Vs Last Month)</h3>

        <div className="space-y-4">
          {categoryComparison.map((item, index) => {
            const change = item.current - item.previous;
            const percentChange = item.previous > 0 ? ((change / item.previous) * 100).toFixed(1) : "0.0";
            const budgetUsed = (item.current / item.budget) * 100;

            return (
              <div key={index} className="border-b border-gray-200 last:border-0 pb-4 last:pb-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-900">{item.category}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-gray-600 text-sm">
                      ${item.current} / ${item.budget}
                    </span>
                    <div className="flex items-center gap-1">
                      {change > 0 ? (
                        <TrendingUp className="w-4 h-4 text-red-600" />
                      ) : (
                        <TrendingDown className="w-4 h-4 text-green-600" />
                      )}
                      <span
                        className={`text-sm ${change > 0 ? "text-red-600" : "text-green-600"
                          }`}
                      >
                        {change > 0 ? "+" : ""}
                        {percentChange}%
                      </span>
                    </div>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${budgetUsed > 100 ? "bg-red-500" : "bg-blue-500"
                      }`}
                    style={{ width: `${Math.min(budgetUsed, 100)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Financial Goals (Simplified/Static for now as requested focus was analytics) */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-900">Financial Goals</h3>
          <Target className="w-5 h-5 text-gray-600" />
        </div>

        <div className="space-y-6">
          {goals.map((goal, index) => {
            const percentage = (goal.current / goal.target) * 100;
            const remaining = goal.target - goal.current;

            return (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-900">{goal.name}</span>
                  <span className="text-gray-600 text-sm">
                    ${goal.current.toLocaleString()} / ${goal.target.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    className={`h-3 rounded-full transition-all ${goal.color}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 text-sm">
                    {percentage.toFixed(1)}% complete
                  </span>
                  <span className="text-gray-600 text-sm">
                    ${remaining.toLocaleString()} remaining
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}