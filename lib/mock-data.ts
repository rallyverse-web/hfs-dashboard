// Mock Data for HappyWise Operations Dashboard

export const employees = [
  { id: "1", name: "Priya Sharma", email: "priya@happywise.com", role: "Senior Advisor", assignedClients: 24, tasksCompleted: 156, pendingTasks: 8, lastActive: "2 minutes ago" },
  { id: "2", name: "Rahul Mehta", email: "rahul@happywise.com", role: "Financial Advisor", assignedClients: 18, tasksCompleted: 98, pendingTasks: 12, lastActive: "15 minutes ago" },
  { id: "3", name: "Ananya Patel", email: "ananya@happywise.com", role: "Tax Specialist", assignedClients: 15, tasksCompleted: 203, pendingTasks: 5, lastActive: "1 hour ago" },
  { id: "4", name: "Vikram Singh", email: "vikram@happywise.com", role: "Insurance Advisor", assignedClients: 21, tasksCompleted: 134, pendingTasks: 9, lastActive: "30 minutes ago" },
  { id: "5", name: "Neha Gupta", email: "neha@happywise.com", role: "Wealth Manager", assignedClients: 12, tasksCompleted: 87, pendingTasks: 6, lastActive: "5 minutes ago" },
];

export const clients = [
  { id: "1", name: "Arjun Kapoor", email: "arjun@email.com", phone: "+91 98765 43210", status: "Active", advisor: "Priya Sharma", lastContact: "Today", nextFollowUp: "Dec 20, 2024", serviceType: "Wealth Management", services: ["Tax Planning", "Investment Advisory"], aum: "₹2.5 Cr" },
  { id: "2", name: "Meera Reddy", email: "meera@email.com", phone: "+91 87654 32109", status: "Awaiting Documents", advisor: "Rahul Mehta", lastContact: "Yesterday", nextFollowUp: "Dec 18, 2024", serviceType: "Tax Planning", services: ["Tax Planning"], aum: "₹85 L" },
  { id: "3", name: "Sanjay Kumar", email: "sanjay@email.com", phone: "+91 76543 21098", status: "Portfolio Review", advisor: "Ananya Patel", lastContact: "2 days ago", nextFollowUp: "Dec 22, 2024", serviceType: "Investment Advisory", services: ["Investment Advisory", "Retirement Planning"], aum: "₹4.2 Cr" },
  { id: "4", name: "Kavitha Nair", email: "kavitha@email.com", phone: "+91 65432 10987", status: "Active", advisor: "Vikram Singh", lastContact: "Today", nextFollowUp: "Jan 5, 2025", serviceType: "Insurance Review", services: ["Insurance Planning", "Life Insurance"], aum: "₹1.8 Cr" },
  { id: "5", name: "Ravi Shankar", email: "ravi@email.com", phone: "+91 54321 09876", status: "Tax Planning", advisor: "Neha Gupta", lastContact: "3 days ago", nextFollowUp: "Dec 25, 2024", serviceType: "Tax Planning", services: ["Tax Planning", "Estate Planning"], aum: "₹3.1 Cr" },
  { id: "6", name: "Deepa Iyer", email: "deepa@email.com", phone: "+91 43210 98765", status: "Inactive", advisor: "Priya Sharma", lastContact: "2 weeks ago", nextFollowUp: "Jan 10, 2025", serviceType: "General Advisory", services: ["General Advisory"], aum: "₹45 L" },
  { id: "7", name: "Amit Verma", email: "amit@email.com", phone: "+91 32109 87654", status: "Active", advisor: "Rahul Mehta", lastContact: "Today", nextFollowUp: "Dec 19, 2024", serviceType: "Wealth Management", services: ["Wealth Management", "Tax Planning"], aum: "₹6.7 Cr" },
  { id: "8", name: "Sunita Desai", email: "sunita@email.com", phone: "+91 21098 76543", status: "Insurance Review", advisor: "Vikram Singh", lastContact: "Yesterday", nextFollowUp: "Dec 21, 2024", serviceType: "Insurance Planning", services: ["Insurance Planning"], aum: "₹92 L" },
];

export const tasks = [
  { id: "1", title: "Complete Tax Assessment", client: "Arjun Kapoor", priority: "High", deadline: "Dec 18, 2024", status: "Pending", assignee: "Priya Sharma", description: "Review and complete annual tax assessment for FY 2024-25" },
  { id: "2", title: "Portfolio Rebalancing", client: "Sanjay Kumar", priority: "Medium", deadline: "Dec 20, 2024", status: "In Progress", assignee: "Ananya Patel", description: "Rebalance investment portfolio based on current market conditions" },
  { id: "3", title: "Insurance Policy Renewal", client: "Kavitha Nair", priority: "High", deadline: "Dec 15, 2024", status: "Pending", assignee: "Vikram Singh", description: "Process insurance policy renewal before expiration" },
  { id: "4", title: "Quarterly Review Meeting", client: "Amit Verma", priority: "Medium", deadline: "Dec 22, 2024", status: "Pending", assignee: "Rahul Mehta", description: "Conduct quarterly financial review meeting" },
  { id: "5", title: "Document Collection", client: "Meera Reddy", priority: "Low", deadline: "Dec 25, 2024", status: "In Progress", assignee: "Rahul Mehta", description: "Collect pending KYC documents from client" },
  { id: "6", title: "Investment Proposal", client: "Ravi Shankar", priority: "High", deadline: "Dec 19, 2024", status: "Completed", assignee: "Neha Gupta", description: "Prepare and present investment proposal" },
  { id: "7", title: "Estate Planning Review", client: "Ravi Shankar", priority: "Medium", deadline: "Jan 5, 2025", status: "Pending", assignee: "Neha Gupta", description: "Review estate planning documents" },
  { id: "8", title: "Tax Filing Preparation", client: "Deepa Iyer", priority: "Low", deadline: "Jan 15, 2025", status: "Pending", assignee: "Priya Sharma", description: "Prepare documents for tax filing" },
];

export const documents = [
  { id: "1", name: "Tax Report FY2024 - Arjun Kapoor", client: "Arjun Kapoor", category: "Tax Reports", uploadDate: "Dec 10, 2024", size: "2.4 MB" },
  { id: "2", name: "Financial Plan - Sanjay Kumar", client: "Sanjay Kumar", category: "Financial Plans", uploadDate: "Dec 8, 2024", size: "1.8 MB" },
  { id: "3", name: "Insurance Policy - Kavitha Nair", client: "Kavitha Nair", category: "Insurance Reports", uploadDate: "Dec 5, 2024", size: "3.2 MB" },
  { id: "4", name: "KYC Documents - Meera Reddy", client: "Meera Reddy", category: "KYC Documents", uploadDate: "Dec 12, 2024", size: "4.1 MB" },
  { id: "5", name: "Investment Proposal - Ravi Shankar", client: "Ravi Shankar", category: "Investment Proposals", uploadDate: "Dec 11, 2024", size: "2.9 MB" },
  { id: "6", name: "Quarterly Report Q3 - Amit Verma", client: "Amit Verma", category: "Financial Plans", uploadDate: "Dec 9, 2024", size: "1.5 MB" },
  { id: "7", name: "Tax Assessment - Deepa Iyer", client: "Deepa Iyer", category: "Tax Reports", uploadDate: "Dec 7, 2024", size: "2.1 MB" },
  { id: "8", name: "Life Insurance Docs - Sunita Desai", client: "Sunita Desai", category: "Insurance Reports", uploadDate: "Dec 6, 2024", size: "3.7 MB" },
];

export const activities = [
  { id: "1", type: "interaction", user: "Priya Sharma", action: "Completed call with", target: "Arjun Kapoor", time: "5 minutes ago", icon: "phone" },
  { id: "2", type: "document", user: "Rahul Mehta", action: "Uploaded document for", target: "Meera Reddy", time: "15 minutes ago", icon: "file" },
  { id: "3", type: "task", user: "Neha Gupta", action: "Completed task", target: "Investment Proposal", time: "30 minutes ago", icon: "check" },
  { id: "4", type: "reminder", user: "System", action: "Follow-up reminder for", target: "Sanjay Kumar", time: "1 hour ago", icon: "bell" },
  { id: "5", type: "client", user: "Vikram Singh", action: "Onboarded new client", target: "Sunita Desai", time: "2 hours ago", icon: "user-plus" },
  { id: "6", type: "interaction", user: "Ananya Patel", action: "Sent email to", target: "Kavitha Nair", time: "3 hours ago", icon: "mail" },
  { id: "7", type: "document", user: "Priya Sharma", action: "Shared Financial Plan with", target: "Ravi Shankar", time: "4 hours ago", icon: "share" },
  { id: "8", type: "task", user: "Rahul Mehta", action: "Started working on", target: "Document Collection", time: "5 hours ago", icon: "play" },
  { id: "9", type: "interaction", user: "Neha Gupta", action: "Scheduled meeting with", target: "Amit Verma", time: "Yesterday", icon: "calendar" },
  { id: "10", type: "client", user: "System", action: "Client status updated", target: "Deepa Iyer - Inactive", time: "Yesterday", icon: "alert" },
];

export const whatsappMessages = [
  { id: "1", client: "Arjun Kapoor", message: "Thank you for the tax report!", direction: "received", time: "10 minutes ago" },
  { id: "2", client: "Meera Reddy", message: "I will send the documents by tomorrow", direction: "received", time: "30 minutes ago" },
  { id: "3", client: "Sanjay Kumar", message: "Your portfolio review is scheduled for Friday", direction: "sent", time: "1 hour ago" },
  { id: "4", client: "Kavitha Nair", message: "Insurance renewal reminder sent", direction: "sent", time: "2 hours ago" },
  { id: "5", client: "Amit Verma", message: "Can we reschedule the meeting?", direction: "received", time: "3 hours ago" },
];

export const clientTimeline = [
  { id: "1", type: "document", title: "Financial Plan Shared", description: "Comprehensive financial plan for 2025 shared via email", date: "Dec 12, 2024", time: "10:30 AM" },
  { id: "2", type: "task", title: "Tax Review Completed", description: "Annual tax review completed and report generated", date: "Dec 10, 2024", time: "3:45 PM" },
  { id: "3", type: "interaction", title: "Phone Call", description: "Discussed investment strategy and risk tolerance", date: "Dec 8, 2024", time: "11:00 AM" },
  { id: "4", type: "document", title: "Document Received", description: "KYC documents received and verified", date: "Dec 5, 2024", time: "2:15 PM" },
  { id: "5", type: "meeting", title: "Quarterly Review Meeting", description: "Q3 performance review meeting conducted", date: "Dec 1, 2024", time: "4:00 PM" },
  { id: "6", type: "task", title: "Follow-Up Scheduled", description: "Next follow-up scheduled for portfolio rebalancing", date: "Nov 28, 2024", time: "9:30 AM" },
];

export const clientNotes = [
  { id: "1", author: "Priya Sharma", content: "Client prefers conservative investment approach. Risk tolerance is low to moderate.", date: "Dec 12, 2024" },
  { id: "2", author: "Rahul Mehta", content: "Interested in tax-saving instruments for FY 2024-25. Discussed ELSS and PPF options.", date: "Dec 8, 2024" },
  { id: "3", author: "Priya Sharma", content: "Planning for daughter's education - requires corpus of 50L by 2030.", date: "Nov 25, 2024" },
];

export const chartData = {
  clientGrowth: [
    { month: "Jul", clients: 85 },
    { month: "Aug", clients: 92 },
    { month: "Sep", clients: 98 },
    { month: "Oct", clients: 105 },
    { month: "Nov", clients: 112 },
    { month: "Dec", clients: 120 },
  ],
  taskCompletion: [
    { month: "Jul", completed: 145, pending: 32 },
    { month: "Aug", completed: 162, pending: 28 },
    { month: "Sep", completed: 178, pending: 35 },
    { month: "Oct", completed: 195, pending: 22 },
    { month: "Nov", completed: 210, pending: 30 },
    { month: "Dec", completed: 156, pending: 40 },
  ],
  employeeProductivity: [
    { name: "Priya", tasks: 156 },
    { name: "Rahul", tasks: 98 },
    { name: "Ananya", tasks: 203 },
    { name: "Vikram", tasks: 134 },
    { name: "Neha", tasks: 87 },
  ],
  clientStatus: [
    { status: "Active", count: 78 },
    { status: "Awaiting Documents", count: 15 },
    { status: "Portfolio Review", count: 12 },
    { status: "Tax Planning", count: 8 },
    { status: "Inactive", count: 7 },
  ],
  conversationVolume: [
    { day: "Mon", sent: 45, received: 52 },
    { day: "Tue", sent: 38, received: 41 },
    { day: "Wed", sent: 52, received: 48 },
    { day: "Thu", sent: 41, received: 55 },
    { day: "Fri", sent: 35, received: 38 },
    { day: "Sat", sent: 12, received: 15 },
    { day: "Sun", sent: 8, received: 10 },
  ],
};

export const metrics = {
  founder: {
    totalClients: 120,
    activeClients: 78,
    pendingTasks: 40,
    overdueTasks: 5,
    employees: 5,
    todayConversations: 24,
  },
  employee: {
    myClients: 24,
    pendingTasks: 8,
    todayFollowUps: 5,
    upcomingReviews: 3,
  },
};

export const healthOverview = {
  healthy: 78,
  needsAttention: 22,
  inactive: 7,
  upcomingReviews: 13,
};

export const pendingFollowUps = [
  { id: "1", client: "Arjun Kapoor", type: "Tax Review", dueDate: "Dec 18, 2024", priority: "High" },
  { id: "2", client: "Sanjay Kumar", type: "Portfolio Review", dueDate: "Dec 20, 2024", priority: "Medium" },
  { id: "3", client: "Kavitha Nair", type: "Insurance Renewal", dueDate: "Dec 15, 2024", priority: "High" },
  { id: "4", client: "Ravi Shankar", type: "Investment Discussion", dueDate: "Dec 19, 2024", priority: "Medium" },
  { id: "5", client: "Amit Verma", type: "Quarterly Review", dueDate: "Dec 22, 2024", priority: "Low" },
];

export const recentDocuments = [
  { id: "1", name: "Tax Report - Arjun Kapoor", type: "Tax Reports", date: "Dec 10, 2024" },
  { id: "2", name: "Insurance Review - Kavitha Nair", type: "Insurance Reports", date: "Dec 8, 2024" },
  { id: "3", name: "Financial Plan - Sanjay Kumar", type: "Financial Plans", date: "Dec 5, 2024" },
  { id: "4", name: "KYC Documents - Meera Reddy", type: "KYC Documents", date: "Dec 3, 2024" },
];

export const aiMockResults = {
  taskExtraction: [
    { id: "t1", task: "Schedule portfolio review meeting", source: "WhatsApp - Arjun Kapoor", confidence: 95, status: "Pending" },
    { id: "t2", task: "Send tax documents for FY2024", source: "Email - Meera Reddy", confidence: 88, status: "Confirmed" },
    { id: "t3", task: "Check insurance renewal status", source: "Call - Kavitha Nair", confidence: 92, status: "Pending" },
    { id: "t4", task: "Prepare quarterly investment report", source: "Email - Amit Verma", confidence: 85, status: "Pending" },
    { id: "t5", task: "Update KYC documents", source: "WhatsApp - Sanjay Kumar", confidence: 78, status: "Confirmed" },
  ],
  dailySummary: {
    date: "Dec 15, 2024",
    totalInteractions: 18,
    tasksCompleted: 7,
    newTasks: 4,
    followUpsCompleted: 3,
    pendingFollowUps: 8,
    keyHighlights: [
      "Completed tax assessment for Arjun Kapoor ahead of deadline",
      "New investment proposal drafted for Ravi Shankar",
      "Insurance renewal processed for Kavitha Nair",
      "Quarterly review scheduled with Amit Verma",
    ],
    urgentItems: [
      "Insurance Policy Renewal - Due today for Kavitha Nair",
      "Tax Assessment Review - Arjun Kapoor needs sign-off",
    ],
  },
  clientCategorization: [
    { category: "High Value", clients: ["Amit Verma", "Arjun Kapoor", "Sanjay Kumar"], count: 3, description: "AUM > ₹2.5 Cr, high engagement" },
    { category: "Growth Potential", clients: ["Ravi Shankar", "Kavitha Nair"], count: 2, description: "Expanding services, increasing AUM" },
    { category: "Needs Attention", clients: ["Meera Reddy"], count: 1, description: "Awaiting documents, follow-up required" },
    { category: "At Risk", clients: ["Deepa Iyer"], count: 1, description: "Inactive > 2 weeks, re-engagement needed" },
  ],
  conversationInsights: [
    { client: "Arjun Kapoor", sentiment: "Positive", topics: ["Tax Planning", "Investment Growth"], summary: "Client satisfied with tax report, interested in exploring mutual funds" },
    { client: "Meera Reddy", sentiment: "Neutral", topics: ["Documentation", "KYC"], summary: "Client will submit KYC documents by tomorrow" },
    { client: "Sanjay Kumar", sentiment: "Positive", topics: ["Portfolio Review", "Market Trends"], summary: "Client excited about portfolio rebalancing opportunities" },
    { client: "Kavitha Nair", sentiment: "Urgent", topics: ["Insurance Renewal", "Deadline"], summary: "Policy expiring soon, needs immediate attention" },
  ],
};
