import React, { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { 
  PaperAirplaneIcon,
  Bars3Icon,
  UserIcon,
  CpuChipIcon,
  MagnifyingGlassIcon,
  PhotoIcon,
  VideoCameraIcon,
  SpeakerWaveIcon,
  DocumentIcon
} from '@heroicons/react/24/outline';

const ChatArea = ({ 
  conversation, 
  selectedModel, 
  onSendMessage, 
  isResearching,
  sidebarOpen,
  onToggleSidebar,
  selectedTools = [],
  FileUploadComponent,
  uploadedFiles = [],
  onFilesSelected,
  onRemoveFile
}) => {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [conversation?.messages]);

  useEffect(() => {
    if (isResearching) {
      setIsTyping(true);
    } else {
      setIsTyping(false);
    }
  }, [isResearching]);

  const handleSend = async () => {
    if (!message.trim()) return;
    
    const messageToSend = message;
    setMessage('');
    await onSendMessage(messageToSend);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <CpuChipIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
            No conversation selected
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            Start a new chat to begin
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-gray-900">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-3">
          {!sidebarOpen && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleSidebar}
              className="p-1"
            >
              <Bars3Icon className="w-5 h-5" />
            </Button>
          )}
          <div className="flex items-center gap-2">
            <CpuChipIcon className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-gray-900 dark:text-white">
              {selectedModel.name}
            </span>
            {selectedModel.isNew && <Badge variant="secondary" className="text-xs">NEW</Badge>}
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          {selectedTools.length > 0 ? (
            <>
              <MagnifyingGlassIcon className="w-4 h-4" />
              <span>{selectedTools.length} tools active</span>
            </>
          ) : (
            <>
              <MagnifyingGlassIcon className="w-4 h-4" />
              <span>Standard mode</span>
            </>
          )}
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 p-4">
        <div className="max-w-4xl mx-auto space-y-6">
          {conversation.messages.length === 0 ? (
            <div className="text-center py-12">
              <CpuChipIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">
                Start a conversation
              </h3>
              <p className="text-gray-500 dark:text-gray-400">
                Ask me anything! I have research capabilities powered by {selectedModel.name}
              </p>
            </div>
          ) : (
            conversation.messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'ai' && (
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <CpuChipIcon className="w-5 h-5 text-white" />
                  </div>
                )}
                
                <div className={`max-w-2xl ${
                  msg.sender === 'user' 
                    ? 'bg-blue-600 text-white rounded-2xl rounded-br-md p-4'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white rounded-2xl rounded-bl-md p-4'
                }`}>
                  {msg.sender === 'ai' && (msg.hasResearch || msg.tools?.length > 0) && (
                    <div className="flex items-center gap-2 mb-2 text-sm text-blue-600 dark:text-blue-400">
                      <MagnifyingGlassIcon className="w-4 h-4" />
                      <span>{msg.hasResearch ? 'Research conducted' : `${msg.tools?.length || 0} tools used`}</span>
                    </div>
                  )}
                  
                  {/* File attachments */}
                  {msg.files && msg.files.length > 0 && (
                    <div className="mb-3 flex flex-wrap gap-2">
                      {msg.files.map((file, index) => (
                        <div key={index} className="flex items-center gap-2 bg-black bg-opacity-20 rounded px-2 py-1 text-xs">
                          {file.type.startsWith('image/') && <PhotoIcon className="w-3 h-3" />}
                          {file.type.startsWith('video/') && <VideoCameraIcon className="w-3 h-3" />}
                          {file.type.startsWith('audio/') && <SpeakerWaveIcon className="w-3 h-3" />}
                          {!file.type.startsWith('image/') && !file.type.startsWith('video/') && !file.type.startsWith('audio/') && <DocumentIcon className="w-3 h-3" />}
                          <span className="truncate max-w-24">{file.name}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                  
                  {msg.sender === 'ai' && (
                    <div className="mt-2 text-xs opacity-70">
                      {msg.model}{msg.tools && msg.tools.length > 0 && ` • ${msg.tools.length} tools`}
                    </div>
                  )}
                </div>
                
                {msg.sender === 'user' && (
                  <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <UserIcon className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
            ))
          )}
          
          {(isTyping || isResearching) && (
            <div className="flex gap-4 justify-start">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                <CpuChipIcon className="w-5 h-5 text-white" />
              </div>
              <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-md p-4">
                {isResearching ? (
                  <div className="flex items-center gap-2 text-blue-600">
                    <MagnifyingGlassIcon className="w-4 h-4 animate-pulse" />
                    <span className="animate-pulse">Researching...</span>
                  </div>
                ) : (
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                )}
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="border-t border-gray-200 dark:border-gray-700 p-4">
        <div className="max-w-4xl mx-auto">
          {/* File Upload Section */}
          {FileUploadComponent && (
            <div className="mb-4">
              <FileUploadComponent
                onFilesSelected={onFilesSelected}
                uploadedFiles={uploadedFiles}
                onRemoveFile={onRemoveFile}
              />
            </div>
          )}
          
          <div className="flex gap-3 items-end">
            <div className="flex-1 relative">
              <Textarea
                ref={textareaRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder={`Ask me anything... (${selectedTools.length > 0 ? selectedTools.length + ' premium tools active' : 'Standard mode'})`}
                className="min-h-[60px] max-h-32 resize-none pr-12 bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700"
                disabled={isResearching}
              />
            </div>
            <Button
              onClick={handleSend}
              disabled={!message.trim() || isResearching}
              className="bg-blue-600 hover:bg-blue-700 text-white p-3"
            >
              <PaperAirplaneIcon className="w-5 h-5" />
            </Button>
          </div>
          
          <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-center">
            Powered by {selectedModel.name} • {selectedTools.length > 0 ? `${selectedTools.length} premium tools active` : 'Standard mode'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatArea;