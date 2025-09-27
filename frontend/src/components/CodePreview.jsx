import React, { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import {
  EyeIcon,
  CodeBracketIcon,
  DevicePhoneMobileIcon,
  ComputerDesktopIcon,
  ArrowDownTrayIcon,
  PlayIcon,
  StopIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

const CodePreview = ({ generatedCode, projectType, isGenerating, onDownload, onDeploy }) => {
  const [previewMode, setPreviewMode] = useState('desktop');
  const [isRunning, setIsRunning] = useState(false);

  if (!generatedCode) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500 dark:text-gray-400">
        <div className="text-center">
          <CodeBracketIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p>Generated code will appear here</p>
        </div>
      </div>
    );
  }

  const getProjectTypeIcon = () => {
    switch (projectType) {
      case 'website':
        return <ComputerDesktopIcon className="w-5 h-5" />;
      case 'mobile':
        return <DevicePhoneMobileIcon className="w-5 h-5" />;
      default:
        return <CodeBracketIcon className="w-5 h-5" />;
    }
  };

  const handleRunPreview = () => {
    setIsRunning(!isRunning);
    // In a real implementation, this would start/stop a preview server
  };

  return (
    <div className="h-full flex flex-col bg-white dark:bg-gray-900 border-l border-gray-200 dark:border-gray-700">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          {getProjectTypeIcon()}
          <h3 className="font-semibold text-gray-900 dark:text-white">
            {projectType === 'website' ? 'Website Preview' : 
             projectType === 'mobile' ? 'Mobile App Preview' : 'Code Preview'}
          </h3>
          <Badge variant="secondary" className="text-xs">
            {isGenerating ? 'Generating...' : 'Ready'}
          </Badge>
        </div>
        
        <div className="flex items-center gap-2">
          {projectType === 'website' && (
            <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded">
              <Button
                variant={previewMode === 'desktop' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setPreviewMode('desktop')}
                className="p-1 h-8"
              >
                <ComputerDesktopIcon className="w-4 h-4" />
              </Button>
              <Button
                variant={previewMode === 'mobile' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setPreviewMode('mobile')}
                className="p-1 h-8"
              >
                <DevicePhoneMobileIcon className="w-4 h-4" />
              </Button>
            </div>
          )}
          
          <Button
            variant={isRunning ? 'destructive' : 'default'}
            size="sm"
            onClick={handleRunPreview}
            className="flex items-center gap-1"
          >
            {isRunning ? <StopIcon className="w-4 h-4" /> : <PlayIcon className="w-4 h-4" />}
            {isRunning ? 'Stop' : 'Run'}
          </Button>
          
          <Button variant="outline" size="sm" onClick={onDownload}>
            <ArrowDownTrayIcon className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Preview Content */}
      <div className="flex-1 overflow-hidden">
        <Tabs defaultValue="preview" className="h-full flex flex-col">
          <TabsList className="mx-4 mt-2 w-fit">
            <TabsTrigger value="preview" className="flex items-center gap-1">
              <EyeIcon className="w-4 h-4" />
              Preview
            </TabsTrigger>
            <TabsTrigger value="code" className="flex items-center gap-1">
              <CodeBracketIcon className="w-4 h-4" />
              Code
            </TabsTrigger>
          </TabsList>

          <TabsContent value="preview" className="flex-1 m-4 mt-2">
            <div className="h-full bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
              {projectType === 'website' ? (
                <div className={`h-full ${
                  previewMode === 'mobile' 
                    ? 'max-w-sm mx-auto border-8 border-gray-800 rounded-3xl' 
                    : 'w-full'
                }`}>
                  {isRunning ? (
                    <iframe
                      src="about:blank"
                      className="w-full h-full bg-white"
                      title="Website Preview"
                    />
                  ) : (
                    <div className="h-full flex items-center justify-center text-gray-500">
                      <div className="text-center">
                        <PlayIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p>Click "Run" to start preview</p>
                      </div>
                    </div>
                  )}
                </div>
              ) : projectType === 'mobile' ? (
                <div className="h-full flex items-center justify-center">
                  <div className="w-80 h-[600px] bg-black rounded-3xl p-2">
                    <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center">
                      {isRunning ? (
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                            <PlayIcon className="w-8 h-8 text-white" />
                          </div>
                          <p className="text-gray-600">App Running</p>
                        </div>
                      ) : (
                        <div className="text-center text-gray-500">
                          <DevicePhoneMobileIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
                          <p>Mobile App Preview</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-500">
                  <p>Preview not available for this project type</p>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="code" className="flex-1 m-4 mt-2">
            <ScrollArea className="h-full bg-gray-900 rounded-lg">
              <div className="p-4">
                <pre className="text-sm text-green-400 font-mono">
                  <code>{generatedCode || '// Generated code will appear here...'}</code>
                </pre>
              </div>
            </ScrollArea>
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer Actions */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {projectType === 'website' ? 'React + Node.js' :
               projectType === 'mobile' ? 'React Native' : 'Custom'}
            </Badge>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Last updated: {new Date().toLocaleTimeString()}
            </span>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <ArrowPathIcon className="w-4 h-4 mr-1" />
              Regenerate
            </Button>
            <Button size="sm" onClick={onDeploy}>
              Deploy
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CodePreview;