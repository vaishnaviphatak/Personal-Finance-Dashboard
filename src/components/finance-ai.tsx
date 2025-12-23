import { Sparkles, Send, Lightbulb, TrendingUp, PiggyBank, Shield } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

const aiRecommendations = [
  {
    icon: PiggyBank,
    title: "Increase Savings Rate",
    description: "Based on your income, you could save an additional $300/month by reducing entertainment and shopping expenses.",
    action: "View Details",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: TrendingUp,
    title: "Investment Opportunity",
    description: "Your emergency fund is well-funded. Consider investing $500/month in a diversified portfolio for long-term growth.",
    action: "Explore Options",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Shield,
    title: "Review Insurance Coverage",
    description: "Your insurance coverage hasn't been updated in 2 years. Review your policies to ensure adequate protection.",
    action: "Schedule Review",
    color: "bg-purple-100 text-purple-600",
  },
];

const chatHistory = [
  {
    role: "assistant",
    message: "Hello! I'm your Finance AI assistant. I can help you analyze spending patterns, create budgets, and provide personalized financial advice. How can I help you today?",
    timestamp: "10:30 AM",
  },
  {
    role: "user",
    message: "How much am I spending on food each month?",
    timestamp: "10:32 AM",
  },
  {
    role: "assistant",
    message: "Based on your recent transactions, you're spending an average of $650 per month on food. This breaks down to:\n\n• Groceries: $420\n• Restaurants: $180\n• Coffee shops: $50\n\nYour food budget is $800/month, so you're well within budget. Great job!",
    timestamp: "10:32 AM",
  },
];

const quickActions = [
  "Analyze my spending trends",
  "Create a savings plan",
  "Review my budget",
  "Find ways to reduce expenses",
  "Plan for retirement",
  "Tax optimization tips",
];

export function FinanceAI() {
  const [messages, setMessages] = useState(chatHistory);
  const [inputMessage, setInputMessage] = useState("");
  
  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessage = {
        role: "user" as const,
        message: inputMessage,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages([...messages, newMessage]);
      setInputMessage("");
      
      // Simulate AI response
      setTimeout(() => {
        const aiResponse = {
          role: "assistant" as const,
          message: "I understand your question. Let me analyze your financial data and provide you with personalized insights...",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 1000);
    }
  };
  
  return (
    <div className="space-y-6">
      {/* Header with Image */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-8 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-white p-3 rounded-lg">
                <Sparkles className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h2 className="text-white">Finance AI Assistant</h2>
                <p className="text-purple-100">Powered by advanced AI technology</p>
              </div>
            </div>
            <p className="text-purple-100 mb-6">
              Get personalized financial insights, smart recommendations, and instant answers to your money questions. Our AI analyzes your spending patterns and helps you make better financial decisions.
            </p>
            <div className="flex gap-4">
              <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                <p className="text-purple-100 text-sm">24/7 Available</p>
              </div>
              <div className="bg-white bg-opacity-20 px-4 py-2 rounded-lg">
                <p className="text-purple-100 text-sm">Personalized Advice</p>
              </div>
            </div>
          </div>
          <div className="relative h-64 lg:h-auto">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1748609278627-4b0e483b9b70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNlJTIwZGFzaGJvYXJkJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc2NDg1ODM5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="AI-powered finance dashboard"
              className="w-full h-full object-cover opacity-80"
            />
          </div>
        </div>
      </div>
      
      {/* AI Recommendations */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-5 h-5 text-blue-600" />
          <h3 className="text-gray-900">AI-Powered Recommendations</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {aiRecommendations.map((rec, index) => (
            <div key={index} className="bg-white rounded-lg p-4 border border-gray-200">
              <div className={`p-2 rounded-lg ${rec.color} w-fit mb-3`}>
                <rec.icon className="w-5 h-5" />
              </div>
              <h4 className="text-gray-900 mb-2">{rec.title}</h4>
              <p className="text-gray-600 text-sm mb-3">{rec.description}</p>
              <button className="text-blue-600 text-sm hover:underline cursor-pointer">
                {rec.action} →
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chat Interface */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 flex flex-col" style={{ height: '600px' }}>
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-gray-900">Chat with Finance AI</h3>
            <p className="text-gray-600 text-sm">Ask questions about your finances</p>
          </div>
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-3 ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-900"
                  }`}
                >
                  <p className="text-sm whitespace-pre-line">{msg.message}</p>
                  <p
                    className={`text-xs mt-1 ${
                      msg.role === "user" ? "text-blue-100" : "text-gray-500"
                    }`}
                  >
                    {msg.timestamp}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask me anything about your finances..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                onClick={handleSendMessage}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="bg-white rounded-lg p-6 border border-gray-200">
          <h3 className="text-gray-900 mb-4">Quick Actions</h3>
          
          <div className="space-y-2">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={() => setInputMessage(action)}
                className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-gray-700 text-sm"
              >
                {action}
              </button>
            ))}
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h4 className="text-gray-900 mb-3">Recent Insights</h4>
            <div className="space-y-3">
              <div className="p-3 bg-green-50 rounded-lg border border-green-200">
                <p className="text-green-900 text-sm">
                  Your savings rate improved by 12% this month!
                </p>
              </div>
              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-blue-900 text-sm">
                  You're on track to reach your vacation savings goal by July 2026.
                </p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-yellow-900 text-sm">
                  Consider reviewing your subscription services to save $45/month.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}