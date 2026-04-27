import React, { useState, useEffect } from 'react';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import 'prismjs/components/prism-python';
import 'prismjs/themes/prism-tomorrow.css';
import { Play, RotateCcw, CheckCircle2, AlertCircle, Loader2, RefreshCw } from 'lucide-react';
import { usePyodide } from '../hooks/usePyodide';

interface CodeEditorProps {
  initialCode: string;
  onCodeChange?: (code: string) => void;
}

export function CodeEditor({ initialCode, onCodeChange }: CodeEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const { isLoading, isReady, runCode, error: pyodideError, loadingProgress, retryLoading } = usePyodide();

  useEffect(() => {
    setCode(initialCode);
  }, [initialCode]);

  const handleCodeChange = (newCode: string) => {
    setCode(newCode);
    onCodeChange?.(newCode);
  };

  const handleRun = async () => {
    if (!isReady) return;
    
    setIsRunning(true);
    setError(null);
    setOutput('');

    try {
      const result = await runCode(code);
      setOutput(result.output);
      setError(result.error);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsRunning(false);
    }
  };

  const handleReset = () => {
    setCode(initialCode);
    setOutput('');
    setError(null);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between bg-slate-800 px-4 py-2 border-b border-slate-700">
        <div className="flex items-center gap-2">
          <span className="text-slate-400 text-sm font-mono">main.py</span>
          {isLoading && (
            <div className="flex items-center gap-1 text-cyan-400 text-xs">
              <Loader2 className="w-3 h-3 animate-spin" />
              <span>{loadingProgress}</span>
            </div>
          )}
          {isReady && !isLoading && (
            <div className="flex items-center gap-1 text-emerald-400 text-xs">
              <CheckCircle2 className="w-3 h-3" />
              <span>Python Ready</span>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          {pyodideError && !isReady && (
            <button
              onClick={retryLoading}
              className="flex items-center gap-1 px-3 py-1.5 text-sm bg-amber-600 hover:bg-amber-500 text-white rounded-md transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span className="hidden sm:inline">重试加载</span>
            </button>
          )}
          <button
            onClick={handleReset}
            className="flex items-center gap-1 px-3 py-1.5 text-sm bg-slate-700 hover:bg-slate-600 text-slate-300 rounded-md transition-colors"
            title="Reset Code"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Reset</span>
          </button>
          <button
            onClick={handleRun}
            disabled={!isReady || isRunning}
            className={`flex items-center gap-1 px-4 py-1.5 text-sm font-medium rounded-md transition-all ${
              isReady && !isRunning
                ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-900 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40'
                : 'bg-slate-700 text-slate-500 cursor-not-allowed'
            }`}
          >
            {isRunning ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Play className="w-4 h-4" />
            )}
            <span className="hidden sm:inline">{isRunning ? 'Running...' : 'Run'}</span>
          </button>
        </div>
      </div>

      <div className="flex-1 flex min-h-0">
        <div className="w-1/2 border-r border-slate-700">
          <Editor
            value={code}
            onValueChange={handleCodeChange}
            highlight={(code) => Prism.highlight(code, Prism.languages.python, 'python')}
            padding={16}
            className="font-mono text-sm"
            style={{
              fontFamily: '"JetBrains Mono", "Fira Code", monospace',
              fontSize: 14,
              backgroundColor: '#1e293b',
              color: '#e2e8f0',
              minHeight: '100%',
              height: '100%',
            }}
            textareaClassName="outline-none"
          />
        </div>

        <div className="w-1/2 flex flex-col bg-slate-900">
          <div className="flex items-center px-4 py-2 bg-slate-800 border-b border-slate-700">
            <span className="text-slate-400 text-sm">Output</span>
          </div>
          <div className="flex-1 overflow-auto p-4 font-mono text-sm">
            {isLoading && (
              <div className="text-center py-8">
                <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-cyan-400" />
                <p className="text-cyan-400">{loadingProgress}</p>
                <p className="text-slate-500 text-xs mt-2">
                  首次加载需要10-30秒，请耐心等待...
                </p>
              </div>
            )}
            {pyodideError && !isReady && (
              <div className="flex flex-col gap-4">
                <div className="flex items-start gap-2 text-red-400">
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span className="whitespace-pre-line">{pyodideError}</span>
                </div>
                <div className="text-slate-400 text-xs">
                  💡 提示：如果网络不稳定，建议使用稳定的网络环境或稍后重试。
                  也可以尝试使用科学上网。
                </div>
              </div>
            )}
            {error && (
              <div className="text-red-400 whitespace-pre-wrap mb-2">
                {error}
              </div>
            )}
            {output && (
              <div className="text-emerald-400 whitespace-pre-wrap">
                {output}
              </div>
            )}
            {!output && !error && isReady && !isRunning && !isLoading && (
              <div className="text-slate-500 italic">
                Click "Run" to execute your code...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
