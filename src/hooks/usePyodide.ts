import { useState, useEffect, useCallback, useRef } from 'react';
import { loadPyodide, type PyodideInterface } from 'pyodide';

interface UsePyodideReturn {
  isLoading: boolean;
  isReady: boolean;
  runCode: (code: string) => Promise<{ output: string; error: string | null }>;
  error: string | null;
}

export function usePyodide(): UsePyodideReturn {
  const [isLoading, setIsLoading] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pyodideRef = useRef<PyodideInterface | null>(null);

  useEffect(() => {
    async function initializePyodide() {
      try {
        setIsLoading(true);
        setError(null);

        const pyodide = await loadPyodide({
          indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.29.3/full/',
        });

        await pyodide.loadPackage(['micropip']);
        const micropip = pyodide.pyimport('micropip');
        
        try {
          await micropip.install('pandas');
          await micropip.install('numpy');
        } catch (e) {
          console.log('Packages may already be installed');
        }

        pyodideRef.current = pyodide;
        setIsReady(true);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load Pyodide';
        setError(errorMessage);
        console.error('Pyodide initialization error:', err);
      } finally {
        setIsLoading(false);
      }
    }

    initializePyodide();
  }, []);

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

  return { isLoading, isReady, runCode, error };
}
