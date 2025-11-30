// Mock AI responses for financial insights (frontend only)
const mockResponses = [
  "Based on your spending pattern, you're doing great! 💰 Your expenses are well-balanced across categories.",
  "I noticed you spent more on food this month. Consider meal prepping to save money! 🍳",
  "Your transaction shows a consistent pattern. Keep tracking your expenses for better insights! 📊",
  "This payment is in line with your usual spending habits. Everything looks normal! ✅",
  "You might want to review your subscription costs - they're adding up! 💳"
];

export const getFinancialInsight = async (userMessage: string): Promise<string> => {
  // Simulate API delay for realism
  await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
  
  // Simple keyword-based responses for common questions
  const lowerMessage = userMessage.toLowerCase();
  
  if (lowerMessage.includes('spend') || lowerMessage.includes('expense')) {
    return "Your spending this month totals $1,120. The largest category is Food at $450, followed by Transport at $280. 📊";
  }
  
  if (lowerMessage.includes('save') || lowerMessage.includes('saving')) {
    return "Great question! Based on your income and expenses, you could save approximately $500 this month. 💪";
  }
  
  if (lowerMessage.includes('budget')) {
    return "Your current budget allocation looks healthy. Consider the 50/30/20 rule for better financial balance! 💡";
  }
  
  if (lowerMessage.includes('transaction') || lowerMessage.includes('payment')) {
    return "This transaction is part of your regular spending pattern. No unusual activity detected! ✨";
  }
  
  // Return a random helpful response for other queries
  return mockResponses[Math.floor(Math.random() * mockResponses.length)];
};