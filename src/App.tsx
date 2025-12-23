import { DashboardHeader } from "./components/dashboard-header";
import { SummaryCards } from "./components/summary-cards";
import { SpendingChart } from "./components/spending-chart";
import { RecentTransactions } from "./components/recent-transactions";
import { BudgetProgress } from "./components/budget-progress";
import { BudgetSummary } from "./components/budget-summary";
import { IncomeExpenseChart } from "./components/income-expense-chart";
import { Documents } from "./components/documents";
import { Analytics } from "./components/analytics";
import { FinanceAI } from "./components/finance-ai";
import { FinanceHero } from "./components/finance-hero";
import { Sidebar } from "./components/sidebar";
import { AuthModal } from "./components/auth-modal";
import { TransactionModal } from "./components/transaction-modal";
import { ActionButtons } from "./components/action-buttons";
import { useState, useEffect } from "react";
import { Document, Transaction } from "./types";

const defaultTransactions: Transaction[] = [
  {
    id: 1,
    type: "expense",
    category: "Shopping",
    description: "Amazon Purchase",
    amount: -89.99,
    date: "Dec 3, 2025",
  },
  {
    id: 2,
    type: "income",
    category: "Salary",
    description: "Monthly Salary",
    amount: 4200.00,
    date: "Dec 1, 2025",
  },
  {
    id: 3,
    type: "expense",
    category: "Food",
    description: "Starbucks",
    amount: -12.50,
    date: "Nov 30, 2025",
  },
  {
    id: 4,
    type: "expense",
    category: "Housing",
    description: "Rent Payment",
    amount: -1200.00,
    date: "Nov 30, 2025",
  },
  {
    id: 5,
    type: "expense",
    category: "Transportation",
    description: "Gas Station",
    amount: -45.00,
    date: "Nov 28, 2025",
  },
  {
    id: 6,
    type: "expense",
    category: "Food",
    description: "Restaurant",
    amount: -68.30,
    date: "Nov 27, 2025",
  },
  {
    id: 7,
    type: "expense",
    category: "Entertainment",
    description: "Movie Tickets",
    amount: -32.00,
    date: "Nov 26, 2025",
  },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<"dashboard" | "transactions" | "budget" | "documents" | "analytics" | "ai">("dashboard");
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);
  const [transactionType, setTransactionType] = useState<"income" | "expense">("income");
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('finance_transactions');
    return saved ? JSON.parse(saved) : defaultTransactions;
  });

  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  // Initial document data
  const initialDocuments: Document[] = [
    {
      id: 1,
      name: "Bank Statement - November 2025",
      type: "PDF",
      category: "Statements",
      size: "2.4 MB",
      date: "Dec 1, 2025",
      color: "text-red-600",
    },
    {
      id: 2,
      name: "Tax Return 2024",
      type: "PDF",
      category: "Tax Documents",
      size: "1.8 MB",
      date: "Nov 15, 2025",
      color: "text-red-600",
    },
    {
      id: 3,
      name: "Investment Portfolio",
      type: "PDF",
      category: "Investments",
      size: "3.2 MB",
      date: "Nov 10, 2025",
      color: "text-red-600",
    },
    {
      id: 4,
      name: "Insurance Policy",
      type: "PDF",
      category: "Insurance",
      size: "1.5 MB",
      date: "Oct 28, 2025",
      color: "text-red-600",
    },
    {
      id: 5,
      name: "Receipt - Amazon",
      type: "PDF",
      category: "Receipts",
      size: "456 KB",
      date: "Dec 3, 2025",
      color: "text-red-600",
    },
    {
      id: 6,
      name: "Utility Bill - December",
      type: "PDF",
      category: "Bills",
      size: "892 KB",
      date: "Dec 1, 2025",
      color: "text-red-600",
    },
    {
      id: 7,
      name: "Credit Card Statement",
      type: "PDF",
      category: "Statements",
      size: "1.2 MB",
      date: "Nov 30, 2025",
      color: "text-red-600",
    },
    {
      id: 8,
      name: "Loan Agreement",
      type: "PDF",
      category: "Loans",
      size: "2.8 MB",
      date: "Oct 15, 2025",
      color: "text-red-600",
    },
  ];

  const [documents, setDocuments] = useState<Document[]>(() => {
    const saved = localStorage.getItem('finance_documents');
    return saved ? JSON.parse(saved) : initialDocuments;
  });

  useEffect(() => {
    localStorage.setItem('finance_documents', JSON.stringify(documents));
  }, [documents]);

  const handleUploadDocument = (newDoc: Document) => {
    setDocuments([newDoc, ...documents]);
  };

  const handleDeleteDocument = (id: number) => {
    setDocuments(documents.filter(doc => doc.id !== id));
  };

  const handleLogin = (email: string, password: string, name?: string) => {
    // In a real app, this would make an API call to authenticate
    console.log("Login attempt:", { email, password, name });

    // Simulate successful login
    setIsLoggedIn(true);
    setUserName(name || email.split('@')[0]);
    setIsAuthModalOpen(false);

    // You can add toast notification here
    alert(`Welcome ${name || email.split('@')[0]}!`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName("");
  };

  const handleAddIncome = () => {
    setTransactionType("income");
    setIsTransactionModalOpen(true);
  };

  const handleAddExpense = () => {
    setTransactionType("expense");
    setIsTransactionModalOpen(true);
  };

  const handleTransactionSubmit = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now(),
      // Ensure expenses are negative
      amount: transaction.type === "expense" ? -Math.abs(transaction.amount) : Math.abs(transaction.amount)
    };

    setTransactions([newTransaction, ...transactions]);
    console.log("New transaction added:", newTransaction);
    alert(`${transaction.type === "income" ? "Income" : "Expense"} of $${Math.abs(transaction.amount)} added successfully!`);
  };

  const handleDeleteTransaction = (id: string | number) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader
        isLoggedIn={isLoggedIn}
        userName={userName}
        onSignInClick={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
      />

      <TransactionModal
        isOpen={isTransactionModalOpen}
        onClose={() => setIsTransactionModalOpen(false)}
        type={transactionType}
        onSubmit={handleTransactionSubmit}
      />

      <div className="flex">
        {/* Left Sidebar Navigation */}
        <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />

        {/* Main Content Area */}
        <main className="flex-1 p-8">
          <div className="max-w-7xl mx-auto">
            {/* Welcome Title */}
            <div className="mb-8">
              <h1 className="text-gray-900">Welcome to Personal Finance</h1>
            </div>

            {activeSection === "dashboard" && (
              <>
                <FinanceHero
                  onGetStarted={() => setActiveSection("ai")}
                  onViewAnalytics={() => setActiveSection("analytics")}
                />

                {/* Action Buttons for Income and Expense */}
                <ActionButtons
                  onAddIncome={handleAddIncome}
                  onAddExpense={handleAddExpense}
                />

                <SummaryCards transactions={transactions} />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                  <IncomeExpenseChart transactions={transactions} />
                  <SpendingChart transactions={transactions} />
                </div>

                {/* Show Recent Transactions on Dashboard */}
                <div className="mt-6">
                  <RecentTransactions
                    userTransactions={transactions}
                    onDelete={handleDeleteTransaction}
                  />
                </div>
              </>
            )}

            {activeSection === "transactions" && (
              <RecentTransactions
                userTransactions={transactions}
                onDelete={handleDeleteTransaction}
              />
            )}

            {activeSection === "budget" && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <BudgetProgress transactions={transactions} />
                <BudgetSummary
                  transactions={transactions}
                  totalBudget={3400} // Sum of default limits (1200+800+500+300+600)
                />
              </div>
            )}

            {activeSection === "documents" && (
              <Documents
                documents={documents}
                onUpload={handleUploadDocument}
                onDelete={handleDeleteDocument}
              />
            )}
            {activeSection === "analytics" && <Analytics transactions={transactions} />}
            {activeSection === "ai" && <FinanceAI />}
          </div>
        </main>
      </div>
    </div>
  );
}