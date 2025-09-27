export const mockModels = [
  {
    id: 'gpt-4o-mini',
    name: 'OpenAI GPT-4o-mini',
    description: "OpenAI's fastest compact model",
    isNew: false
  },
  {
    id: 'gpt-5-mini',
    name: 'OpenAI GPT-5 Mini',
    description: 'Advanced unified AI model',
    isNew: true
  },
  {
    id: 'gpt-5',
    name: 'OpenAI GPT-5',
    description: 'Advanced unified AI model',
    isNew: true
  },
  {
    id: 'gpt-o3',
    name: 'OpenAI GPT-o3',
    description: "OpenAI's deep reasoning model",
    isNew: true
  },
  {
    id: 'claude-4-sonnet',
    name: 'Anthropic Claude 4 Sonnet',
    description: "Anthropic's best coding model",
    isNew: true
  },
  {
    id: 'chatly-o1',
    name: 'Chatly-o1 ⚡️',
    description: 'Open-source reasoning powerhouse',
    isNew: true
  },
  {
    id: 'grok-4',
    name: 'Grok 4',
    description: "X.AI's latest reasoning model",
    isNew: true
  },
  {
    id: 'gemini-2-5-pro',
    name: 'Google Gemini 2.5 Pro',
    description: "Google's most capable AI yet",
    isNew: true
  },
  {
    id: 'gemini-2-5-flash',
    name: 'Google Gemini 2.5 Flash',
    description: "Google's latest reasoning model",
    isNew: false
  },
  {
    id: 'grok-3-mini',
    name: 'Grok 3 Mini',
    description: "X.AI's advanced reasoning model",
    isNew: false
  },
  {
    id: 'gpt-4-1-nano',
    name: 'OpenAI GPT-4.1-nano',
    description: "OpenAI's fastest compact model",
    isNew: true
  },
  {
    id: 'gpt-4-1-mini',
    name: 'OpenAI GPT-4.1-mini',
    description: "OpenAI's fastest compact model",
    isNew: true
  },
  {
    id: 'o4-mini',
    name: 'OpenAI o4-mini',
    description: "OpenAI's efficient reasoning model",
    isNew: false
  },
  {
    id: 'gpt-4-1',
    name: 'OpenAI GPT-4.1',
    description: "OpenAI's most advanced model",
    isNew: true
  },
  {
    id: 'o4-mini-high',
    name: 'OpenAI o4-mini (High)',
    description: "OpenAI's best reasoning model",
    isNew: false
  },
  {
    id: 'gpt-4o',
    name: 'OpenAI GPT-4o',
    description: "OpenAI's most advanced model",
    isNew: false
  },
  {
    id: 'deepseek-r1',
    name: 'Deepseek R1',
    description: 'Optimized for reasoning tasks',
    isNew: false,
    isPreview: true
  },
  {
    id: 'claude-3-7-sonnet',
    name: 'Anthropic Claude 3.7 Sonnet',
    description: "Anthropic's most advanced model",
    isNew: false
  }
];

export const mockConversations = [
  {
    id: '1',
    title: 'Welcome to Enhanced AI',
    createdAt: new Date().toISOString(),
    messages: [
      {
        id: '1',
        content: 'Hello! I\'m your enhanced AI assistant with access to premium tools like Perplexity Pro, Grammarly Business, Midjourney Premium, Blackbox Premium, and full-stack development capabilities. I can help you create websites, mobile apps, generate images, write content, and much more. What would you like to build today?',
        sender: 'ai',
        timestamp: new Date().toISOString(),
        model: 'OpenAI GPT-4o-mini',
        tools: ['perplexity-pro'],
        hasResearch: false
      }
    ]
  }
];