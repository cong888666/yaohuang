import React from 'react';
import { useCourseStore } from '../store/courseStore';
import { CodeEditor } from '../components/CodeEditor';
import { BookOpen, ChevronRight, ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export function Courses() {
  const {
    courses,
    currentCourseId,
    currentLessonId,
    setCurrentCourse,
    setCurrentLesson,
    getCurrentCourse,
    getCurrentLesson,
  } = useCourseStore();

  const currentCourse = getCurrentCourse();
  const currentLesson = getCurrentLesson();

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'intermediate':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'advanced':
        return 'bg-red-500/10 text-red-400 border-red-500/20';
      default:
        return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'Beginner';
      case 'intermediate':
        return 'Intermediate';
      case 'advanced':
        return 'Advanced';
      default:
        return difficulty;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <div className="flex-1 flex overflow-hidden">
        <aside className="w-80 bg-slate-900 border-r border-slate-800 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-slate-800">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              Course Content
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {courses.map((course) => (
              <div key={course.id} className="space-y-2">
                <button
                  onClick={() => setCurrentCourse(course.id)}
                  className={cn(
                    'w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                    currentCourseId === course.id
                      ? 'bg-cyan-500/10 text-cyan-400'
                      : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  )}
                >
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{course.icon}</span>
                    <span>{course.title}</span>
                  </span>
                  {currentCourseId === course.id ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </button>
                {currentCourseId === course.id && (
                  <div className="pl-4 space-y-1">
                    {course.lessons.map((lesson) => (
                      <button
                        key={lesson.id}
                        onClick={() => setCurrentLesson(lesson.id)}
                        className={cn(
                          'w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                          currentLessonId === lesson.id
                            ? 'bg-slate-800 text-white border-l-2 border-cyan-500'
                            : 'text-slate-500 hover:bg-slate-800/50 hover:text-slate-300'
                        )}
                      >
                        {lesson.title}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </aside>

        <main className="flex-1 flex flex-col overflow-hidden">
          {currentLesson ? (
            <>
              <div className="p-6 border-b border-slate-800 bg-slate-900/50">
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-white mb-2">{currentLesson.title}</h1>
                    <p className="text-slate-400">{currentLesson.description}</p>
                  </div>
                  <span className={cn(
                    'px-3 py-1 text-xs font-medium rounded-full border',
                    getDifficultyColor(currentLesson.difficulty)
                  )}>
                    {getDifficultyLabel(currentLesson.difficulty)}
                  </span>
                </div>
                <div className="mt-4 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                  <p className="text-slate-300 text-sm leading-relaxed">
                    💡 <span className="text-white font-medium">Tip:</span> {currentLesson.explanation}
                  </p>
                </div>
              </div>
              <div className="flex-1 min-h-0">
                <CodeEditor initialCode={currentLesson.code} />
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <BookOpen className="w-16 h-16 text-slate-700 mx-auto mb-4" />
                <h2 className="text-xl font-bold text-slate-400">Select a lesson to begin</h2>
                <p className="text-slate-600 mt-2">Choose from the course list on the left</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
