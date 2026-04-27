import React, { useState } from 'react';
import { CodeEditor } from '../components/CodeEditor';
import { Code2, Trophy, Lightbulb, CheckCircle2 } from 'lucide-react';

interface PracticeProblem {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  initialCode: string;
  hint: string;
  solution: string;
}

const practiceProblems: PracticeProblem[] = [
  {
    id: '1',
    title: 'Create a DataFrame',
    description: 'Create a DataFrame from a dictionary with columns: Name, Age, City',
    difficulty: 'Easy',
    initialCode: `import pandas as pd

# Your code here
data = {
    'Name': ['Alice', 'Bob', 'Charlie'],
    'Age': [25, 30, 35],
    'City': ['New York', 'London', 'Paris']
}

df = pd.DataFrame(data)
print(df)`,
    hint: 'Use pd.DataFrame() with your dictionary',
    solution: `import pandas as pd

data = {
    'Name': ['Alice', 'Bob', 'Charlie'],
    'Age': [25, 30, 35],
    'City': ['New York', 'London', 'Paris']
}

df = pd.DataFrame(data)
print(df)`
  },
  {
    id: '2',
    title: 'Filter Rows',
    description: 'Filter the DataFrame to show only people older than 30',
    difficulty: 'Medium',
    initialCode: `import pandas as pd

data = {
    'Name': ['Alice', 'Bob', 'Charlie', 'David'],
    'Age': [25, 30, 35, 40],
    'City': ['New York', 'London', 'Paris', 'Tokyo']
}

df = pd.DataFrame(data)

# Your code here
filtered = df[df['Age'] > 30]
print(filtered)`,
    hint: 'Use boolean indexing: df[df[\'column\'] > value]',
    solution: `import pandas as pd

data = {
    'Name': ['Alice', 'Bob', 'Charlie', 'David'],
    'Age': [25, 30, 35, 40],
    'City': ['New York', 'London', 'Paris', 'Tokyo']
}

df = pd.DataFrame(data)

filtered = df[df['Age'] > 30]
print(filtered)`
  },
  {
    id: '3',
    title: 'Calculate Average',
    description: 'Calculate the average age from the DataFrame',
    difficulty: 'Easy',
    initialCode: `import pandas as pd

data = {
    'Name': ['Alice', 'Bob', 'Charlie', 'David'],
    'Age': [25, 30, 35, 40],
    'City': ['New York', 'London', 'Paris', 'Tokyo']
}

df = pd.DataFrame(data)

# Your code here
average_age = df['Age'].mean()
print(f'Average age: {average_age}')`,
    hint: 'Use the .mean() method on the column',
    solution: `import pandas as pd

data = {
    'Name': ['Alice', 'Bob', 'Charlie', 'David'],
    'Age': [25, 30, 35, 40],
    'City': ['New York', 'London', 'Paris', 'Tokyo']
}

df = pd.DataFrame(data)

average_age = df['Age'].mean()
print(f'Average age: {average_age}')`
  }
];

export function Practice() {
  const [selectedProblemId, setSelectedProblemId] = useState<string>(practiceProblems[0].id);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);

  const selectedProblem = practiceProblems.find(p => p.id === selectedProblemId)!;

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Medium':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Hard':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <div className="flex-1 flex overflow-hidden">
        <aside className="w-80 bg-slate-900 border-r border-slate-800 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-800">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              Practice Problems
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {practiceProblems.map((problem) => (
              <button
                key={problem.id}
                onClick={() => {
                  setSelectedProblemId(problem.id);
                  setShowHint(false);
                  setShowSolution(false);
                }}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selectedProblemId === problem.id
                    ? 'bg-cyan-500/10 border-cyan-500/50 text-white'
                    : 'bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-slate-600'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h3 className="font-medium">{problem.title}</h3>
                  <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${getDifficultyColor(problem.difficulty)}`}>
                    {problem.difficulty}
                  </span>
                </div>
                <p className="text-sm text-slate-500 line-clamp-2">{problem.description}</p>
              </button>
            ))}
          </div>
        </aside>

        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="p-6 border-b border-slate-800 bg-slate-900/50">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-white mb-2">{selectedProblem.title}</h1>
                <p className="text-slate-400">{selectedProblem.description}</p>
              </div>
              <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getDifficultyColor(selectedProblem.difficulty)}`}>
                {selectedProblem.difficulty}
              </span>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowHint(!showHint);
                  if (showSolution) setShowSolution(false);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  showHint
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Lightbulb className="w-4 h-4" />
                Hint
              </button>
              <button
                onClick={() => {
                  setShowSolution(!showSolution);
                  if (showHint) setShowHint(false);
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  showSolution
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                Solution
              </button>
            </div>

            {showHint && (
              <div className="mt-4 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                <p className="text-amber-300 text-sm flex items-start gap-2">
                  <Lightbulb className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  {selectedProblem.hint}
                </p>
              </div>
            )}

            {showSolution && (
              <div className="mt-4 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="text-emerald-400 font-medium text-sm">Solution</span>
                </div>
                <pre className="text-slate-300 text-sm font-mono bg-slate-900/50 p-4 rounded-lg overflow-x-auto">
                  {selectedProblem.solution}
                </pre>
              </div>
            )}
          </div>

          <div className="flex-1 min-h-0">
            <CodeEditor initialCode={selectedProblem.initialCode} />
          </div>
        </main>
      </div>
    </div>
  );
}
