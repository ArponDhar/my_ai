import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import {
  AcademicCapIcon,
  DocumentTextIcon,
  LinkIcon,
  MapIcon,
  BookmarkIcon,
  ClipboardDocumentIcon,
  ArrowDownTrayIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const AcademicFeatures = ({ selectedTools, content, onGenerate }) => {
  const [citations, setCitations] = useState([]);
  const [mindmapData, setMindmapData] = useState(null);
  const [flashcards, setFlashcards] = useState([]);

  const generateCitations = () => {
    // Mock citations for demonstration
    const mockCitations = [
      {
        id: 1,
        authors: 'Smith, J., & Johnson, A.',
        year: '2024',
        title: 'Advanced AI Applications in Academic Research',
        journal: 'Journal of Artificial Intelligence',
        volume: '45',
        pages: '123-145',
        doi: '10.1000/182'
      },
      {
        id: 2,
        authors: 'Brown, M., et al.',
        year: '2023',
        title: 'Machine Learning in Educational Technology',
        conference: 'International Conference on Educational AI',
        pages: '67-89',
        doi: '10.1109/ICEAI.2023.123'
      }
    ];
    setCitations(mockCitations);
  };

  const generateMindmap = () => {
    // Mock mindmap data
    const mockMindmap = {
      central: 'AI Research',
      branches: [
        {
          topic: 'Machine Learning',
          subtopics: ['Neural Networks', 'Deep Learning', 'Reinforcement Learning']
        },
        {
          topic: 'Applications',
          subtopics: ['Healthcare', 'Education', 'Finance']
        },
        {
          topic: 'Challenges',
          subtopics: ['Ethics', 'Bias', 'Interpretability']
        }
      ]
    };
    setMindmapData(mockMindmap);
  };

  const generateFlashcards = () => {
    // Mock flashcards
    const mockFlashcards = [
      {
        id: 1,
        front: 'What is Machine Learning?',
        back: 'A subset of AI that enables systems to learn and improve from experience without being explicitly programmed.'
      },
      {
        id: 2,
        front: 'Define Neural Networks',
        back: 'Computing systems inspired by biological neural networks, consisting of interconnected nodes (neurons) that process information.'
      },
      {
        id: 3,
        front: 'What is Deep Learning?',
        back: 'A subset of machine learning using neural networks with multiple layers to model and understand complex patterns.'
      }
    ];
    setFlashcards(mockFlashcards);
  };

  const formatCitation = (citation, style = 'APA') => {
    if (style === 'APA') {
      return `${citation.authors} (${citation.year}). ${citation.title}. ${citation.journal || citation.conference}, ${citation.volume ? `${citation.volume}, ` : ''}${citation.pages}. https://doi.org/${citation.doi}`;
    }
    return citation.title;
  };

  if (!selectedTools.some(tool => 
    ['google-scholar', 'citation-manager', 'mindmap-generator', 'flashcard-maker', 'academic-writer'].includes(tool)
  )) {
    return null;
  }

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4">
      <Tabs defaultValue="citations" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="citations" className="flex items-center gap-1">
            <BookmarkIcon className="w-4 h-4" />
            Citations
          </TabsTrigger>
          <TabsTrigger value="mindmap" className="flex items-center gap-1">
            <MapIcon className="w-4 h-4" />
            MindMap
          </TabsTrigger>
          <TabsTrigger value="flashcards" className="flex items-center gap-1">
            <ClipboardDocumentIcon className="w-4 h-4" />
            Flashcards
          </TabsTrigger>
          <TabsTrigger value="latex" className="flex items-center gap-1">
            <DocumentTextIcon className="w-4 h-4" />
            LaTeX
          </TabsTrigger>
        </TabsList>

        <TabsContent value="citations" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AcademicCapIcon className="w-5 h-5" />
                Academic Citations
                <Badge variant="secondary" className="ml-auto">Google Scholar</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button onClick={generateCitations} size="sm">
                    Generate Citations
                  </Button>
                  <Button variant="outline" size="sm">
                    Search Scholar
                  </Button>
                </div>
                
                {citations.length > 0 && (
                  <ScrollArea className="h-64">
                    <div className="space-y-3">
                      {citations.map((citation) => (
                        <div key={citation.id} className="p-3 bg-white dark:bg-gray-900 rounded border">
                          <div className="text-sm font-medium mb-1">{citation.title}</div>
                          <div className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                            {citation.authors} ({citation.year})
                          </div>
                          <div className="text-xs bg-gray-100 dark:bg-gray-800 p-2 rounded font-mono">
                            {formatCitation(citation)}
                          </div>
                          <div className="flex gap-2 mt-2">
                            <Button variant="ghost" size="sm">
                              <ClipboardDocumentIcon className="w-3 h-3 mr-1" />
                              Copy
                            </Button>
                            <Button variant="ghost" size="sm">
                              <LinkIcon className="w-3 h-3 mr-1" />
                              DOI
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="mindmap" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapIcon className="w-5 h-5" />
                Interactive MindMap
                <Badge variant="secondary" className="ml-auto">AI Generated</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button onClick={generateMindmap} size="sm">
                  Generate MindMap
                </Button>
                
                {mindmapData && (
                  <div className="bg-white dark:bg-gray-900 rounded-lg p-6 border">
                    <div className="text-center mb-6">
                      <div className="inline-block bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-4 py-2 rounded-full font-semibold">
                        {mindmapData.central}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {mindmapData.branches.map((branch, index) => (
                        <div key={index} className="text-center">
                          <div className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-3 py-2 rounded-lg font-medium mb-3">
                            {branch.topic}
                          </div>
                          <div className="space-y-2">
                            {branch.subtopics.map((subtopic, subIndex) => (
                              <div key={subIndex} className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-sm">
                                {subtopic}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button variant="outline" size="sm">
                        <ArrowDownTrayIcon className="w-3 h-3 mr-1" />
                        Export PNG
                      </Button>
                      <Button variant="outline" size="sm">
                        Edit MindMap
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="flashcards" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardDocumentIcon className="w-5 h-5" />
                Study Flashcards
                <Badge variant="secondary" className="ml-auto">AI Generated</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button onClick={generateFlashcards} size="sm">
                  Generate Flashcards
                </Button>
                
                {flashcards.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {flashcards.map((card) => (
                      <div key={card.id} className="bg-white dark:bg-gray-900 rounded-lg border overflow-hidden">
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20">
                          <div className="font-semibold text-blue-800 dark:text-blue-200">
                            {card.front}
                          </div>
                        </div>
                        <div className="p-4">
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {card.back}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="latex" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DocumentTextIcon className="w-5 h-5" />
                LaTeX Document
                <Badge variant="secondary" className="ml-auto">Overleaf</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Button size="sm">
                    Generate LaTeX
                  </Button>
                  <Button variant="outline" size="sm">
                    Open in Overleaf
                  </Button>
                </div>
                
                <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                  <div className="mb-2 text-gray-400">% LaTeX Template for Academic Paper</div>
                  {`\\documentclass[12pt]{article}
\\usepackage[utf8]{inputenc}
\\usepackage{amsmath}
\\usepackage{graphicx}
\\usepackage{cite}

\\title{Your Research Paper Title}
\\author{Your Name}
\\date{\\today}

\\begin{document}
\\maketitle

\\begin{abstract}
Your abstract here...
\\end{abstract}

\\section{Introduction}
Your introduction here...

\\section{Methodology}
Your methodology here...

\\bibliographystyle{IEEEtran}
\\bibliography{references}

\\end{document}`}
                </div>
                
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <ClipboardDocumentIcon className="w-3 h-3 mr-1" />
                    Copy LaTeX
                  </Button>
                  <Button variant="outline" size="sm">
                    <ArrowDownTrayIcon className="w-3 h-3 mr-1" />
                    Download .tex
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AcademicFeatures;