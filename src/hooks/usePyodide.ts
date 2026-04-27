import { useState, useEffect, useCallback, useRef } from 'react';
import { loadPyodide, type PyodideInterface } from 'pyodide';

interface UsePyodideReturn {
  isLoading: boolean;
  isReady: boolean;
  runCode: (code: string) => Promise<{ output: string; error: string | null }>;
  error: string | null;
  loadingProgress: string;
  retryLoading: () => void;
}

const CDN_URLS = [
  'https://cdn.jsdelivr.net/pyodide/v0.29.3/full/',
  'https://cdnjs.cloudflare.com/ajax/libs/pyodide/0.29.3/',
  'https://unpkg.com/pyodide@0.29.3/full/',
];

export function usePyodide(): UsePyodideReturn {
  const [isLoading, setIsLoading] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingProgress, setLoadingProgress] = useState('正在初始化Python...');
  const pyodideRef = useRef<PyodideInterface | null>(null);
  const cdnIndexRef = useRef(0);

  const loadPyodideWithFallback = useCallback(async () => {
    let lastError: Error | null = null;
    
    for (let i = cdnIndexRef.current; i < CDN_URLS.length; i++) {
      const indexURL = CDN_URLS[i];
      try {
        console.log(`尝试从CDN加载: ${indexURL}`);
        setLoadingProgress(`正在从CDN${i + 1}加载Python环境...`);
        
        const pyodide = await loadPyodide({
          indexURL,
          stdout: (text) => console.log('Pyodide stdout:', text),
          stderr: (text) => console.error('Pyodide stderr:', text),
        });

        setLoadingProgress('正在加载数据分析库...');
        
        // 使用Pyodide内置的包加载，比micropip快得多
        await pyodide.loadPackage(['numpy', 'pandas']);

        pyodideRef.current = pyodide;
        setIsReady(true);
        cdnIndexRef.current = i; // 记住成功的CDN
        return true;
      } catch (err) {
        console.error(`CDN${i + 1}加载失败:`, err);
        lastError = err instanceof Error ? err : new Error(String(err));
        continue;
      }
    }

    throw lastError || new Error('所有CDN都无法加载');
  }, []);

  const initializePyodide = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      await loadPyodideWithFallback();
      setLoadingProgress('加载完成！');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to load Pyodide';
      setError(`加载失败: ${errorMessage}\n\n请检查网络连接，或点击重试按钮。`);
      console.error('Pyodide initialization error:', err);
    } finally {
      setIsLoading(false);
    }
  }, [loadPyodideWithFallback]);

  const retryLoading = useCallback(() => {
    cdnIndexRef.current = 0;
    initializePyodide();
  }, [initializePyodide]);

  useEffect(() => {
    initializePyodide();
  }, [initializePyodide]);

  const runCode = useCallback(async (code: string): Promise<{ output: string; error: string | null }> => {
    if (!pyodideRef.current) {
      return { output: '', error: 'Pyodide is not ready yet' };
    }

    try {
      const pyodide = pyodideRef.current;
      
      pyodide.runPython(`
import sys
from io import StringIO
sys.stdout = StringIO()
sys.stderr = StringIO()
`);

      let executionError: string | null = null;
      try {
        await pyodide.runPythonAsync(code);
      } catch (err) {
        executionError = err instanceof Error ? err.message : String(err);
      }

      const stdout = pyodide.runPython('sys.stdout.getvalue()') as string;
      const stderr = pyodide.runPython('sys.stderr.getvalue()') as string;

      let output = stdout;
      let finalError = executionError;

      if (stderr && !executionError) {
        finalError = stderr;
      }

      return { output, error: finalError };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : String(err);
      return { output: '', error: errorMessage };
    }
  }, []);

  return { isLoading, isReady, runCode, error, loadingProgress, retryLoading };
}
