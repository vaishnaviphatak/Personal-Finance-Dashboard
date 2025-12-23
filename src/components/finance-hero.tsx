import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ArrowUpRight, TrendingUp } from "lucide-react";

interface FinanceHeroProps {
  onGetStarted?: () => void;
  onViewAnalytics?: () => void;
}

export function FinanceHero({ onGetStarted, onViewAnalytics }: FinanceHeroProps) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl overflow-hidden mb-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left Side - Text Content */}
        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 bg-blue-500 bg-opacity-50 text-white px-3 py-1 rounded-full text-sm w-fit mb-4">
            <TrendingUp className="w-4 h-4" />
            <span>Your finances are on track</span>
          </div>
          
          <h2 className="text-white mb-4">
            Take Control of Your Financial Future
          </h2>
          
          <p className="text-blue-100 mb-6">
            Track expenses, monitor investments, and achieve your financial goals with intelligent insights and personalized recommendations powered by AI.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onGetStarted}
              className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              Get Started
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button 
              onClick={onViewAnalytics}
              className="border-2 border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:bg-opacity-10 transition-colors cursor-pointer"
            >
              View Analytics
            </button>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-blue-500">
            <div>
              <p className="text-blue-200 text-sm mb-1">Total Assets</p>
              <p className="text-white">$24,580</p>
            </div>
            <div>
              <p className="text-blue-200 text-sm mb-1">This Month</p>
              <p className="text-white">+$4,140</p>
            </div>
            <div>
              <p className="text-blue-200 text-sm mb-1">Growth</p>
              <p className="text-white">+12.5%</p>
            </div>
          </div>
        </div>
        
        {/* Right Side - Image */}
        <div className="relative h-64 lg:h-auto">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1579621970588-a35d0e7ab9b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb25leSUyMGludmVzdG1lbnQlMjBncm93dGh8ZW58MXx8fHwxNzY0ODQyODkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Financial growth and investment"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-transparent opacity-20" />
        </div>
      </div>
    </div>
  );
}