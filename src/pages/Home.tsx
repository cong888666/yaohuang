import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Code2, Terminal, Zap, CheckCircle2 } from 'lucide-react';

export function Home() {
  const features = [
    {
      icon: BookOpen,
      title: 'Structured Courses',
      description: '从基础到高级，循序渐进的学习路径',
    },
    {
      icon: Terminal,
      title: 'Live Code Editor',
      description: '浏览器中直接运行Python代码，无需安装',
    },
    {
      icon: Code2,
      title: 'Hands-on Practice',
      description: '丰富的练习题目，巩固所学知识',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-violet-900/40 via-slate-950 to-slate-950" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full mb-8">
              <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-sm text-slate-300">Powered by Pyodide</span>
            </div>

            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              <span className="block text-white">Master Pandas</span>
              <span className="block bg-gradient-to-r from-cyan-400 via-violet-400 to-orange-400 bg-clip-text text-transparent">
                in Your Browser
              </span>
            </h1>

            <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
              从零基础到精通，通过交互式练习掌握数据分析。无需安装任何软件，
              只需一个浏览器即可开始学习。
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/courses"
                className="group inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-violet-500 text-slate-900 font-bold rounded-xl hover:from-cyan-400 hover:to-violet-400 transition-all shadow-lg shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105"
              >
                Start Learning
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/practice"
                className="inline-flex items-center gap-2 px-8 py-4 bg-slate-800 text-white font-medium rounded-xl hover:bg-slate-700 transition-all border border-slate-700"
              >
                <Code2 className="w-5 h-5" />
                Try Practice
              </Link>
            </div>
          </div>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="group relative bg-slate-900/50 backdrop-blur border border-slate-800 rounded-2xl p-8 hover:border-cyan-500/50 transition-all hover:-translate-y-1"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-violet-500/20 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-400">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-8 md:p-12 border border-slate-800">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">为什么选择 PandasCamp?</h2>
              <ul className="space-y-4">
                {[
                  '无需安装Python或任何依赖库',
                  '实时运行代码，立即看到结果',
                  '从基础到高级的完整课程体系',
                  '丰富的实战练习题',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="text-slate-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 shadow-2xl">
                <div className="bg-slate-900 px-4 py-2 border-b border-slate-700 flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="p-4 font-mono text-sm">
                  <div className="text-cyan-400">{'>>> '}<span className="text-white">import pandas as pd</span></div>
                  <div className="text-cyan-400">{'>>> '}<span className="text-white">df = pd.DataFrame()</span></div>
                  <div className="text-emerald-400 mt-2"># Data analysis made easy!</div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-cyan-500/20 rounded-full blur-2xl" />
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-400" />
              <span className="text-slate-400 text-sm">PandasCamp © 2024</span>
            </div>
            <div className="flex items-center gap-6">
              <Link to="/courses" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
                Courses
              </Link>
              <Link to="/practice" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
                Practice
              </Link>
              <Link to="/resources" className="text-slate-500 hover:text-slate-300 text-sm transition-colors">
                Resources
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
