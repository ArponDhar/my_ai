import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import {
  MagnifyingGlassIcon,
  PencilIcon,
  ShieldCheckIcon,
  PhotoIcon,
  CodeBracketIcon,
  DevicePhoneMobileIcon,
  GlobeAltIcon,
  SparklesIcon,
  CpuChipIcon
} from '@heroicons/react/24/outline';

const ToolSelector = ({ selectedTools, onToolToggle, activeTab, setActiveTab }) => {
  const toolCategories = {
    research: {
      icon: <MagnifyingGlassIcon className="w-5 h-5" />,
      label: 'Research',
      tools: [
        {
          id: 'perplexity-pro',
          name: 'Perplexity Pro',
          description: 'Advanced web search with real-time data',
          premium: true
        },
        {
          id: 'google-scholar',
          name: 'Google Scholar',
          description: 'Academic paper search with citations',
          premium: true
        },
        {
          id: 'web-search',
          name: 'Web Search',
          description: 'Enhanced web research capabilities',
          premium: false
        },
        {
          id: 'link-analyzer',
          name: 'Link Analyzer',
          description: 'Analyze any website or document from URL',
          premium: true
        },
        {
          id: 'arxiv-search',
          name: 'arXiv Search',
          description: 'Search scientific preprints and papers',
          premium: false
        }
      ]
    },
    writing: {
      icon: <PencilIcon className="w-5 h-5" />,
      label: 'Writing',
      tools: [
        {
          id: 'academic-writer',
          name: 'Academic Writer Pro',
          description: 'Q1 journal & conference paper writing',
          premium: true
        },
        {
          id: 'grammarly-business',
          name: 'Grammarly Business',
          description: 'Advanced grammar and style checking',
          premium: true
        },
        {
          id: 'plagiarism-free',
          name: 'Plagiarism-Free Writer',
          description: 'Generate original academic content',
          premium: true
        },
        {
          id: 'citation-manager',
          name: 'Citation Manager',
          description: 'Auto-generate proper citations & references',
          premium: true
        },
        {
          id: 'humanizer',
          name: 'AI Humanizer',
          description: 'Make AI text sound more human',
          premium: true
        },
        {
          id: 'bypass-gpt',
          name: 'Bypass GPT Pro',
          description: 'Bypass AI detection systems',
          premium: true
        },
        {
          id: 'zero-gpt',
          name: 'Zero GPT Pro',
          description: 'Advanced AI detection bypass',
          premium: true
        },
        {
          id: 'overleaf-latex',
          name: 'Overleaf LaTeX',
          description: 'Professional LaTeX document creation',
          premium: true
        }
      ]
    },
    creative: {
      icon: <PhotoIcon className="w-5 h-5" />,
      label: 'Creative',
      tools: [
        {
          id: 'midjourney-premium',
          name: 'Midjourney Premium',
          description: 'Advanced AI image generation',
          premium: true
        },
        {
          id: 'dalle-3',
          name: 'DALL-E 3',
          description: 'OpenAI image generation',
          premium: true
        },
        {
          id: 'stable-diffusion',
          name: 'Stable Diffusion XL',
          description: 'Open-source image generation',
          premium: false
        }
      ]
    },
    coding: {
      icon: <CodeBracketIcon className="w-5 h-5" />,
      label: 'Coding',
      tools: [
        {
          id: 'blackbox-premium',
          name: 'Blackbox Premium',
          description: 'Advanced coding assistant',
          premium: true
        },
        {
          id: 'github-copilot',
          name: 'GitHub Copilot',
          description: 'AI pair programming',
          premium: true
        },
        {
          id: 'code-interpreter',
          name: 'Code Interpreter',
          description: 'Execute and test code',
          premium: false
        }
      ]
    },
    development: {
      icon: <GlobeAltIcon className="w-5 h-5" />,
      label: 'Development',
      tools: [
        {
          id: 'fullstack-builder',
          name: 'Full-Stack Builder',
          description: 'Create complete web applications',
          premium: true
        },
        {
          id: 'mobile-app-builder',
          name: 'Mobile App Builder',
          description: 'Build iOS & Android apps',
          premium: true
        },
        {
          id: 'github-integration',
          name: 'GitHub Integration',
          description: 'Save, fork, and manage code repositories',
          premium: true
        },
        {
          id: 'ui-generator',
          name: 'UI Generator',
          description: 'Generate responsive interfaces',
          premium: false
        },
        {
          id: 'api-builder',
          name: 'API Builder',
          description: 'Create REST APIs automatically',
          premium: false
        },
        {
          id: 'deployment-assistant',
          name: 'Deployment Assistant',
          description: 'Deploy apps to cloud platforms',
          premium: true
        }
      ]
    },
    education: {
      icon: <SparklesIcon className="w-5 h-5" />,
      label: 'Education',
      tools: [
        {
          id: 'mindmap-generator',
          name: 'MindMap Generator',
          description: 'Create intelligent mind maps',
          premium: true
        },
        {
          id: 'flashcard-maker',
          name: 'Flashcard Maker',
          description: 'Generate study flashcards',
          premium: true
        },
        {
          id: 'problem-solver',
          name: 'Complex Problem Solver',
          description: 'Solve any complex academic problem',
          premium: true
        },
        {
          id: 'subject-tutor',
          name: 'Subject Tutor',
          description: 'Expert tutoring in any subject',
          premium: false
        },
        {
          id: 'exam-prep',
          name: 'Exam Preparation',
          description: 'Comprehensive exam preparation',
          premium: true
        }
      ]
    }
  };

  return (
    <div className="border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-5 h-auto p-1">
          {Object.entries(toolCategories).map(([key, category]) => (
            <TabsTrigger
              key={key}
              value={key}
              className="flex flex-col items-center gap-1 py-2 px-3 data-[state=active]:bg-blue-50 dark:data-[state=active]:bg-blue-900/20"
            >
              {category.icon}
              <span className="text-xs">{category.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {Object.entries(toolCategories).map(([key, category]) => (
          <TabsContent key={key} value={key} className="p-4">
            <div className="space-y-3">
              <h3 className="font-medium text-gray-900 dark:text-white flex items-center gap-2">
                {category.icon}
                {category.label} Tools
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {category.tools.map((tool) => (
                  <div
                    key={tool.id}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedTools.includes(tool.id)
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                        : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                    }`}
                    onClick={() => onToolToggle(tool.id)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-sm text-gray-900 dark:text-white">
                            {tool.name}
                          </h4>
                          {tool.premium && (
                            <Badge variant="secondary" className="text-xs bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                              PRO
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {tool.description}
                        </p>
                      </div>
                      {selectedTools.includes(tool.id) && (
                        <SparklesIcon className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* Active Tools Summary */}
      {selectedTools.length > 0 && (
        <div className="px-4 py-2 bg-gray-50 dark:bg-gray-700 border-t border-gray-200 dark:border-gray-600">
          <div className="flex items-center gap-2 text-sm">
            <CpuChipIcon className="w-4 h-4 text-blue-500" />
            <span className="text-gray-600 dark:text-gray-400">Active Tools:</span>
            <div className="flex flex-wrap gap-1">
              {selectedTools.map((toolId) => {
                const tool = Object.values(toolCategories)
                  .flatMap(cat => cat.tools)
                  .find(t => t.id === toolId);
                return (
                  <Badge key={toolId} variant="outline" className="text-xs">
                    {tool?.name}
                  </Badge>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ToolSelector;