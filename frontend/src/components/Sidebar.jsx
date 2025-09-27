import React, { useState } from 'react';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { 
  PlusIcon, 
  ChatBubbleLeftIcon, 
  TrashIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';
import { Badge } from './ui/badge';

const Sidebar = ({ 
  isOpen, 
  onToggle, 
  conversations, 
  activeConversationId, 
  onSelectConversation, 
  onNewConversation,
  onDeleteConversation,
  selectedModel,
  onModelChange,
  models
}) => {
  const [showAllModels, setShowAllModels] = useState(false);
  
  const visibleModels = showAllModels ? (models || []) : (models || []).slice(0, 8);

  if (!isOpen) {
    return (
      <div className="w-0 overflow-hidden transition-all duration-300">
        <div className="invisible">
          {/* Hidden content to maintain layout */}
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col transition-all duration-300">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold text-gray-900 dark:text-white">ChatGPT Clone</h1>
          <Button
            variant="ghost"
            size="sm"
            onClick={onToggle}
            className="p-1"
          >
            <XMarkIcon className="w-5 h-5" />
          </Button>
        </div>
        
        <Button 
          onClick={onNewConversation}
          className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white"
        >
          <PlusIcon className="w-4 h-4" />
          New Chat
        </Button>
      </div>

      {/* Model Selection */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="mb-3">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
            AI Model
          </label>
          <Select value={selectedModel.id} onValueChange={(value) => {
            const model = models.find(m => m.id === value);
            onModelChange(model);
          }}>
            <SelectTrigger className="w-full">
              <SelectValue>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium">{selectedModel.name}</span>
                  {selectedModel.isNew && <Badge variant="secondary" className="text-xs">NEW</Badge>}
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="max-h-80">
              {visibleModels.map((model) => (
                <SelectItem key={model?.id || Math.random()} value={model?.id || ''}>
                  <div className="flex items-center justify-between w-full">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{model?.name || 'Unknown Model'}</span>
                        {model?.isNew && <Badge variant="secondary" className="text-xs">NEW</Badge>}
                        {model?.isPreview && <Badge variant="outline" className="text-xs">Preview</Badge>}
                        {model?.isPremium && <Badge variant="secondary" className="text-xs bg-gradient-to-r from-purple-500 to-pink-500 text-white">PREMIUM</Badge>}
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{model?.description || 'No description'}</p>
                    </div>
                  </div>
                </SelectItem>
              ))}
              {!showAllModels && (models || []).length > 8 && (
                <SelectItem value="show-more" onSelect={(e) => {
                  e.preventDefault();
                  setShowAllModels(true);
                }}>
                  <div className="flex items-center gap-2 text-blue-600">
                    <ChevronDownIcon className="w-4 h-4" />
                    Show {(models || []).length - 8} more models
                  </div>
                </SelectItem>
              )}
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <MagnifyingGlassIcon className="w-3 h-3" />
          <span>Research abilities enabled</span>
        </div>
      </div>

      {/* Conversations */}
      <div className="flex-1 overflow-hidden">
        <div className="p-4">
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Recent Chats</h3>
        </div>
        
        <ScrollArea className="flex-1 px-2">
          <div className="space-y-2 pb-4">
            {(conversations || []).map((conversation) => (
              <div
                key={conversation?.id || Math.random()}
                onClick={() => onSelectConversation(conversation?.id)}
                className={`group flex items-center gap-3 p-3 mx-2 rounded-lg cursor-pointer transition-colors ${
                  activeConversationId === conversation?.id
                    ? 'bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <ChatBubbleLeftIcon className="w-4 h-4 text-gray-400 dark:text-gray-500 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {conversation?.title || 'Untitled Chat'}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {(conversation?.messages || []).length} messages
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteConversation(conversation?.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1"
                >
                  <TrashIcon className="w-4 h-4 text-red-500" />
                </Button>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default Sidebar;