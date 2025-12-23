import { Wallet, Bell, Settings, LogOut, User, CreditCard, HelpCircle, BellRing, Check } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "./ui/popover";
import { Button } from "./ui/button";

interface DashboardHeaderProps {
  isLoggedIn: boolean;
  userName: string;
  onSignInClick: () => void;
  onLogout: () => void;
}

export function DashboardHeader({ isLoggedIn, userName, onSignInClick, onLogout }: DashboardHeaderProps) {
  const notifications = [
    { title: "Bill Reminder", message: "Rent due in 3 days", time: "2h ago", unread: true },
    { title: "Budget Alert", message: "Entertainment budget exceeded", time: "5h ago", unread: true },
    { title: "Income Received", message: "Salary deposited", time: "1d ago", unread: false },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-full mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg shadow-sm">
              <Wallet className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-gray-900 font-bold text-lg hidden sm:block">Finance Dashboard</h1>
              <p className="text-gray-500 text-sm">
                {isLoggedIn ? `Welcome back, ${userName}` : "Welcome back, Guest"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">

            {/* Notifications Popover */}
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative text-gray-600 hover:text-blue-600 hover:bg-blue-50">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-0" align="end">
                <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                  <h4 className="font-semibold text-gray-900">Notifications</h4>
                  <span className="text-xs text-blue-600 cursor-pointer hover:underline">Mark all read</span>
                </div>
                <div className="max-h-[300px] overflow-y-auto">
                  {notifications.map((note, index) => (
                    <div key={index} className={`p-4 border-b border-gray-50 hover:bg-gray-50 cursor-pointer ${note.unread ? 'bg-blue-50/50' : ''}`}>
                      <div className="flex items-start gap-3">
                        <div className={`mt-1 p-1.5 rounded-full ${note.unread ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'}`}>
                          <BellRing className="w-3 h-3" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{note.title}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{note.message}</p>
                          <p className="text-[10px] text-gray-400 mt-1.5">{note.time}</p>
                        </div>
                        {note.unread && <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-2 text-center border-t border-gray-100">
                  <Button variant="ghost" size="sm" className="w-full text-xs text-gray-500 h-8">View all notifications</Button>
                </div>
              </PopoverContent>
            </Popover>

            {/* Settings Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="text-gray-600 hover:text-gray-900 hover:bg-gray-100">
                  <Settings className="w-5 h-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer">
                  <User className="mr-2 w-4 h-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <CreditCard className="mr-2 w-4 h-4" />
                  <span>Billing & Subscription</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <Settings className="mr-2 w-4 h-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50" onClick={onLogout}>
                  <LogOut className="mr-2 w-4 h-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {isLoggedIn ? (
              <div className="flex items-center gap-2 pl-2 border-l border-gray-200">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 text-white w-9 h-9 rounded-full flex items-center justify-center shadow-sm">
                  <span className="font-medium text-sm">{userName.charAt(0).toUpperCase()}</span>
                </div>
              </div>
            ) : (
              <Button
                onClick={onSignInClick}
                className="bg-blue-600 hover:bg-blue-700 text-white ml-2"
              >
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}