import React, { useState, useRef, useEffect } from 'react';
import Sidebar from './Sidebar';
import ChatArea from './ChatArea';
import { mockModels, mockConversations } from '../data/mock';

const ChatInterface = () => {
  const [selectedModel, setSelectedModel] = useState(mockModels[0]);
  const [conversations, setConversations] = useState(mockConversations);
  const [activeConversationId, setActiveConversationId] = useState(mockConversations[0]?.id);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isResearching, setIsResearching] = useState(false);

  const activeConversation = conversations.find(c => c.id === activeConversationId);

  const handleSendMessage = async (message) => {
    if (!message.trim() || !activeConversation) return;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      content: message,
      sender: 'user',
      timestamp: new Date().toISOString()
    };

    // Update conversation with user message
    setConversations(prev => 
      prev.map(conv => 
        conv.id === activeConversationId 
          ? { ...conv, messages: [...conv.messages, userMessage] }
          : conv
      )
    );

    // Simulate AI response with research if enabled
    setIsResearching(true);
    
    setTimeout(() => {
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        content: generateMockResponse(message, selectedModel, isResearching),
        sender: 'ai',
        timestamp: new Date().toISOString(),
        model: selectedModel.name,
        hasResearch: isResearching
      };

      setConversations(prev => 
        prev.map(conv => 
          conv.id === activeConversationId 
            ? { ...conv, messages: [...conv.messages, aiMessage] }
            : conv
        )
      );
      setIsResearching(false);
    }, isResearching ? 2000 : 1000);
  };

  const handleNewConversation = () => {
    const newConversation = {
      id: Date.now().toString(),
      title: 'New Chat',
      messages: [],
      createdAt: new Date().toISOString()
    };
    
    setConversations(prev => [newConversation, ...prev]);
    setActiveConversationId(newConversation.id);
  };

  const handleSelectConversation = (conversationId) => {
    setActiveConversationId(conversationId);
  };

  const handleDeleteConversation = (conversationId) => {
    setConversations(prev => prev.filter(conv => conv.id !== conversationId));
    if (activeConversationId === conversationId) {
      const remaining = conversations.filter(conv => conv.id !== conversationId);
      setActiveConversationId(remaining[0]?.id || null);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900">
      <Sidebar 
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={handleSelectConversation}
        onNewConversation={handleNewConversation}
        onDeleteConversation={handleDeleteConversation}
        selectedModel={selectedModel}
        onModelChange={setSelectedModel}
        models={mockModels}
      />
      
      <ChatArea 
        conversation={activeConversation}
        selectedModel={selectedModel}
        onSendMessage={handleSendMessage}
        isResearching={isResearching}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />
    </div>
  );
};

const generateMockResponse = (message, model, withResearch) => {
  const researchPrefix = withResearch ? "[Research enabled] Based on current information: \n\n" : "";
  
  const responses = [
    `${researchPrefix}That's an interesting question about ${message}. As ${model.name}, I can help you understand this topic better. Here's what I think...`,
    `${researchPrefix}I'd be happy to help with that! Using ${model.name}'s capabilities, I can provide you with detailed insights...`,
    `${researchPrefix}Great question! Let me break this down for you using ${model.name}'s advanced reasoning...`,
    `${researchPrefix}I understand you're asking about ${message}. With ${model.name}, I can offer you comprehensive analysis...`
  ];
  
  return responses[Math.floor(Math.random() * responses.length)];
};

export default ChatInterface;