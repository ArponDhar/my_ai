import React, { useState, useRef, useEffect } from 'react';
import Sidebar from './Sidebar';
import ChatArea from './ChatArea';
import ToolSelector from './ToolSelector';
import CodePreview from './CodePreview';
import FileUpload from './FileUpload';
import AcademicFeatures from './AcademicFeatures';
import { mockModels, mockConversations } from '../data/mock';
import { Button } from './ui/button';
import { 
  Bars3Icon,
  EyeIcon,
  EyeSlashIcon,
  ChevronLeftIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';

const EnhancedChatInterface = () => {
  const [selectedModel, setSelectedModel] = useState(mockModels[0]);
  const [conversations, setConversations] = useState(mockConversations);
  const [activeConversationId, setActiveConversationId] = useState(mockConversations[0]?.id);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [isResearching, setIsResearching] = useState(false);
  const [selectedTools, setSelectedTools] = useState(['perplexity-pro']);
  const [activeToolTab, setActiveToolTab] = useState('research');
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [generatedCode, setGeneratedCode] = useState(null);
  const [projectType, setProjectType] = useState('website');
  const [isGeneratingCode, setIsGeneratingCode] = useState(false);

  const activeConversation = conversations.find(c => c.id === activeConversationId);

  const handleSendMessage = async (message) => {
    if (!message.trim() || !activeConversation) return;

    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      content: message,
      sender: 'user',
      timestamp: new Date().toISOString(),
      files: uploadedFiles.length > 0 ? [...uploadedFiles] : undefined
    };

    // Update conversation with user message
    setConversations(prev => 
      prev.map(conv => 
        conv.id === activeConversationId 
          ? { ...conv, messages: [...conv.messages, userMessage] }
          : conv
      )
    );

    // Clear uploaded files after sending
    setUploadedFiles([]);

    // Check if this is a code generation request
    const isCodeRequest = message.toLowerCase().includes('create') || 
                         message.toLowerCase().includes('build') ||
                         message.toLowerCase().includes('generate') ||
                         message.toLowerCase().includes('website') ||
                         message.toLowerCase().includes('app');

    if (isCodeRequest && selectedTools.includes('fullstack-builder')) {
      setIsGeneratingCode(true);
      setPreviewOpen(true);
      
      // Simulate code generation
      setTimeout(() => {
        const mockCode = generateMockCode(message);
        setGeneratedCode(mockCode);
        setIsGeneratingCode(false);
      }, 3000);
    }

    // Simulate AI response with selected tools
    setIsResearching(selectedTools.some(tool => 
      ['perplexity-pro', 'web-search'].includes(tool)
    ));
    
    setTimeout(() => {
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        content: generateEnhancedResponse(message, selectedModel, selectedTools, isCodeRequest),
        sender: 'ai',
        timestamp: new Date().toISOString(),
        model: selectedModel.name,
        tools: selectedTools,
        hasResearch: selectedTools.some(tool => 
          ['perplexity-pro', 'web-search'].includes(tool)
        )
      };

      setConversations(prev => 
        prev.map(conv => 
          conv.id === activeConversationId 
            ? { ...conv, messages: [...conv.messages, aiMessage] }
            : conv
        )
      );
      setIsResearching(false);
    }, selectedTools.includes('perplexity-pro') ? 3000 : 1500);
  };

  const generateMockCode = (request) => {
    if (request.toLowerCase().includes('mobile') || request.toLowerCase().includes('app')) {
      setProjectType('mobile');
      return `import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const App = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Your App</Text>
      <Text style={styles.subtitle}>Generated with AI</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
});`;
    } else {
      setProjectType('website');
      return `import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to Your Website</h1>
        <p>Generated with AI-powered tools</p>
        <button className="cta-button">
          Get Started
        </button>
      </header>
    </div>
  );
}

export default App;`;
    }
  };

  const generateEnhancedResponse = (message, model, tools, isCodeRequest) => {
    let response = '';
    
    // Handle different tool capabilities
    if (tools.includes('google-scholar')) {
      response += '[Google Scholar Search] Searching academic databases for relevant papers...\n\n';
    }
    
    if (tools.includes('perplexity-pro')) {
      response += '[Perplexity Pro Search] Conducting advanced web research...\n\n';
    }
    
    if (tools.includes('link-analyzer')) {
      const urlRegex = /(https?:\/\/[^\s]+)/g;
      const urls = message.match(urlRegex);
      if (urls) {
        response += `[Link Analyzer] Analyzing provided URLs: ${urls.join(', ')}\n\n`;
        response += `I've extracted and analyzed the content from the provided links. Here's what I found:\n\n`;
      }
    }
    
    if (tools.includes('academic-writer')) {
      response += '[Academic Writer Pro] Generating Q1 journal-ready content with proper citations...\n\n';
    }
    
    if (tools.includes('plagiarism-free')) {
      response += '[Plagiarism-Free Writer] Ensuring 100% original content...\n\n';
    }
    
    if (tools.includes('mindmap-generator')) {
      response += '[MindMap Generator] Creating intelligent mind maps for better understanding...\n\n';
    }
    
    if (tools.includes('problem-solver')) {
      response += '[Complex Problem Solver] Analyzing and solving complex academic problems...\n\n';
    }
    
    if (isCodeRequest && tools.includes('fullstack-builder')) {
      response += `I'm generating a complete ${projectType === 'mobile' ? 'mobile application' : 'website'} for you! Here's what I'm creating:\n\n`;
      response += `✅ Project structure\n`;
      response += `✅ Frontend components\n`;
      response += `✅ Backend API${projectType === 'website' ? '\n✅ Database integration' : ''}\n`;
      response += `✅ Responsive design\n`;
      if (tools.includes('github-integration')) {
        response += `✅ GitHub repository setup\n`;
      }
      response += `\nThe preview is being generated on the right panel. You can see the live preview, edit the code, and deploy when ready!`;
    } else if (tools.includes('grammarly-business')) {
      response += `[Grammar Enhanced] I've analyzed your request with advanced grammar checking. `;
    } else if (tools.includes('blackbox-premium')) {
      response += `[Blackbox Premium] Using advanced coding capabilities: `;
    }
    
    response += `\n\nAs ${model.name} with enhanced capabilities, I can provide you with comprehensive assistance. Here's my response to "${message}":\n\n`;
    
    // Add tool-specific responses
    if (tools.includes('citation-manager')) {
      response += `I've also generated proper academic citations and references below. All content is formatted for Q1 journal submission standards.`;
    }
    
    return response;
  };

  const handleToolToggle = (toolId) => {
    setSelectedTools(prev => 
      prev.includes(toolId)
        ? prev.filter(id => id !== toolId)
        : [...prev, toolId]
    );
  };

  const handleFilesSelected = (files) => {
    setUploadedFiles(prev => [...prev, ...files]);
  };

  const handleRemoveFile = (index) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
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
    setGeneratedCode(null);
    setPreviewOpen(false);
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
      {/* Sidebar */}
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
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Tool Selector */}
        <ToolSelector 
          selectedTools={selectedTools}
          onToolToggle={handleToolToggle}
          activeTab={activeToolTab}
          setActiveTab={setActiveToolTab}
        />
        
        {/* Chat and Preview Layout */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 flex overflow-hidden">
            {/* Chat Area */}
            <div className={`flex-1 flex flex-col ${previewOpen ? 'max-w-[60%]' : ''}`}>
              <ChatArea 
                conversation={activeConversation}
                selectedModel={selectedModel}
                onSendMessage={handleSendMessage}
                isResearching={isResearching}
                sidebarOpen={sidebarOpen}
                onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                selectedTools={selectedTools}
                FileUploadComponent={FileUpload}
                uploadedFiles={uploadedFiles}
                onFilesSelected={handleFilesSelected}
                onRemoveFile={handleRemoveFile}
              />
            </div>
            
            {/* Code Preview Panel */}
            {previewOpen && (
              <div className="w-[40%] min-w-[400px] relative">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setPreviewOpen(false)}
                  className="absolute top-2 right-2 z-10 bg-white dark:bg-gray-800 shadow-md"
                >
                  <EyeSlashIcon className="w-4 h-4" />
                </Button>
                <CodePreview 
                  generatedCode={generatedCode}
                  projectType={projectType}
                  isGenerating={isGeneratingCode}
                  onDownload={() => console.log('Download code')}
                  onDeploy={() => console.log('Deploy project')}
                />
              </div>
            )}
          </div>
          
          {/* Academic Features Panel */}
          <AcademicFeatures 
            selectedTools={selectedTools}
            content={activeConversation?.messages}
            onGenerate={(type) => console.log('Generate', type)}
          />
        </div>
          
          {/* Code Preview Panel */}
          {previewOpen && (
            <div className="w-[40%] min-w-[400px] relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setPreviewOpen(false)}
                className="absolute top-2 right-2 z-10 bg-white dark:bg-gray-800 shadow-md"
              >
                <EyeSlashIcon className="w-4 h-4" />
              </Button>
              <CodePreview 
                generatedCode={generatedCode}
                projectType={projectType}
                isGenerating={isGeneratingCode}
                onDownload={() => console.log('Download code')}
                onDeploy={() => console.log('Deploy project')}
              />
            </div>
          )}
        </div>
      </div>
      
      {/* Preview Toggle (when closed) */}
      {!previewOpen && generatedCode && (
        <Button
          onClick={() => setPreviewOpen(true)}
          className="fixed bottom-4 right-4 shadow-lg"
          size="lg"
        >
          <EyeIcon className="w-5 h-5 mr-2" />
          Show Preview
        </Button>
      )}
    </div>
  );
};

export default EnhancedChatInterface;