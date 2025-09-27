export const mockModels = [
  // OpenAI Models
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
    id: 'gpt-4-1',
    name: 'OpenAI GPT-4.1',
    description: "OpenAI's most advanced model",
    isNew: true
  },
  {
    id: 'gpt-4o',
    name: 'OpenAI GPT-4o',
    description: "OpenAI's most advanced model",
    isNew: false
  },
  {
    id: 'o4-mini',
    name: 'OpenAI o4-mini',
    description: "OpenAI's efficient reasoning model",
    isNew: false
  },
  
  // Anthropic Models
  {
    id: 'claude-4-sonnet',
    name: 'Anthropic Claude 4 Sonnet',
    description: "Anthropic's best coding model",
    isNew: true
  },
  {
    id: 'claude-3-7-sonnet',
    name: 'Anthropic Claude 3.7 Sonnet',
    description: "Anthropic's most advanced model",
    isNew: false
  },
  
  // Google Models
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
  
  // Premium AI Models with Research Capabilities
  {
    id: 'midjourney-premium',
    name: 'Midjourney Premium AI',
    description: 'Advanced image generation with research capabilities',
    isNew: true,
    isPremium: true
  },
  {
    id: 'blackbox-premium',
    name: 'Blackbox Premium AI',
    description: 'Advanced coding AI with research abilities',
    isNew: true,
    isPremium: true
  },
  {
    id: 'deepseek-premium',
    name: 'Deepseek Premium',
    description: 'Enhanced reasoning with research capabilities',
    isNew: true,
    isPremium: true
  },
  {
    id: 'grok-ai-pro',
    name: 'Grok AI Pro',
    description: "X.AI's premium model with research abilities",
    isNew: true,
    isPremium: true
  },
  {
    id: 'meta-ai-pro',
    name: 'Meta AI Pro',
    description: "Meta's advanced AI with research capabilities",
    isNew: true,
    isPremium: true
  },
  {
    id: 'kimi-k2-premium',
    name: 'Kimi K2 Premium',
    description: 'Advanced AI with research and academic capabilities',
    isNew: true,
    isPremium: true
  },
  
  // Emergent.sh Premium Models
  {
    id: 'emergent-academic-pro',
    name: 'Emergent Academic Pro',
    description: 'Academic writing with Q1 journal capabilities',
    isNew: true,
    isPremium: true
  },
  {
    id: 'emergent-research-master',
    name: 'Emergent Research Master',
    description: 'Advanced research with Google Scholar integration',
    isNew: true,
    isPremium: true
  },
  {
    id: 'emergent-code-architect',
    name: 'Emergent Code Architect',
    description: 'Full-stack development with GitHub integration',
    isNew: true,
    isPremium: true
  },
  {
    id: 'emergent-latex-pro',
    name: 'Emergent LaTeX Pro',
    description: 'Advanced LaTeX with Overleaf integration',
    isNew: true,
    isPremium: true
  },
  {
    id: 'emergent-mindmap-ai',
    name: 'Emergent MindMap AI',
    description: 'Intelligent mindmaps and flashcard generation',
    isNew: true,
    isPremium: true
  },
  
  // Other Premium Models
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
    id: 'grok-3-mini',
    name: 'Grok 3 Mini',
    description: "X.AI's advanced reasoning model",
    isNew: false
  },
  {
    id: 'deepseek-r1',
    name: 'Deepseek R1',
    description: 'Optimized for reasoning tasks',
    isNew: false,
    isPreview: true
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