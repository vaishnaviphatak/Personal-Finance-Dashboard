import { LayoutDashboard, Receipt, Wallet, FileText, BarChart3, Sparkles, ChevronRight } from "lucide-react";

interface SidebarProps {
  activeSection: "dashboard" | "transactions" | "budget" | "documents" | "analytics" | "ai";
  setActiveSection: (section: "dashboard" | "transactions" | "budget" | "documents" | "analytics" | "ai") => void;
}

const menuItems = [
  {
    id: "dashboard" as const,
    label: "Dashboard",
    icon: LayoutDashboard,
    description: "Overview & Summary",
  },
  {
    id: "transactions" as const,
    label: "Transactions",
    icon: Receipt,
    description: "Recent Activities",
  },
  {
    id: "budget" as const,
    label: "Budget",
    icon: Wallet,
    description: "Budget Tracking",
  },
  {
    id: "documents" as const,
    label: "Documents",
    icon: FileText,
    description: "File Management",
  },
  {
    id: "analytics" as const,
    label: "Analytics",
    icon: BarChart3,
    description: "Insights & Trends",
  },
  {
    id: "ai" as const,
    label: "Finance AI",
    icon: Sparkles,
    description: "AI Assistant",
  },
];

export function Sidebar({ activeSection, setActiveSection }: SidebarProps) {
  return (
    <aside className="w-80 bg-white border-r border-gray-200 min-h-screen sticky top-0">
      <div className="p-6">
        <div className="mb-8">
          <h3 className="text-gray-900 mb-2">Navigation</h3>
          <p className="text-gray-600 text-sm">Manage your finances</p>
        </div>
        
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive = activeSection === item.id;
            const Icon = item.icon;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.id)}
                className={`w-full flex items-center justify-between p-4 rounded-lg transition-all cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`p-2 rounded-lg ${
                    isActive ? "bg-blue-500" : "bg-gray-100"
                  }`}>
                    <Icon className={`w-5 h-5 ${
                      isActive ? "text-white" : "text-gray-600"
                    }`} />
                  </div>
                  <div className="text-left">
                    <p className={`${isActive ? "text-white" : "text-gray-900"}`}>
                      {item.label}
                    </p>
                    <p className={`text-sm ${
                      isActive ? "text-blue-100" : "text-gray-500"
                    }`}>
                      {item.description}
                    </p>
                  </div>
                </div>
                {isActive && <ChevronRight className="w-5 h-5 text-white" />}
              </button>
            );
          })}
        </nav>
        
        <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            <p className="text-gray-900">Pro Tip</p>
          </div>
          <p className="text-gray-600 text-sm">
            Use Finance AI to get personalized recommendations based on your spending patterns.
          </p>
        </div>
      </div>
    </aside>
  );
}