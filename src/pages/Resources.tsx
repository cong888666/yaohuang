import React from 'react';
import { BookOpen, Video, ExternalLink, FileText, Code, GraduationCap } from 'lucide-react';

interface Resource {
  title: string;
  description: string;
  url: string;
  type: 'documentation' | 'tutorial' | 'video' | 'course';
}

const resources: Resource[] = [
  {
    title: 'Pandas Official Documentation',
    description: 'The official pandas documentation - your ultimate reference',
    url: 'https://pandas.pydata.org/docs/',
    type: 'documentation',
  },
  {
    title: '10 Minutes to Pandas',
    description: 'Quick introduction to pandas from the official docs',
    url: 'https://pandas.pydata.org/docs/user_guide/10min.html',
    type: 'tutorial',
  },
  {
    title: 'Pandas User Guide',
    description: 'Comprehensive guide covering all pandas features',
    url: 'https://pandas.pydata.org/docs/user_guide/index.html',
    type: 'documentation',
  },
  {
    title: 'Kaggle Pandas Course',
    description: 'Free interactive pandas course on Kaggle',
    url: 'https://www.kaggle.com/learn/pandas',
    type: 'course',
  },
  {
    title: 'Data School Pandas Tutorial',
    description: 'Excellent video tutorials by Kevin Markham',
    url: 'https://www.youtube.com/watch?v=yz7Z7Pekcu8',
    type: 'video',
  },
  {
    title: 'Pandas Cheat Sheet',
    description: 'Quick reference for common pandas operations',
    url: 'https://pandas.pydata.org/Pandas_Cheat_Sheet.pdf',
    type: 'documentation',
  },
  {
    title: 'Real Python Pandas Tutorials',
    description: 'Collection of practical pandas tutorials',
    url: 'https://realpython.com/tutorials/pandas/',
    type: 'tutorial',
  },
  {
    title: 'Python for Data Analysis Book',
    description: 'Book by Wes McKinney, creator of pandas',
    url: 'https://www.oreilly.com/library/view/python-for-data/9781449319793/',
    type: 'documentation',
  },
];

export function Resources() {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'documentation':
        return FileText;
      case 'tutorial':
        return BookOpen;
      case 'video':
        return Video;
      case 'course':
        return GraduationCap;
      default:
        return Code;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'documentation':
        return 'from-blue-500 to-cyan-500';
      case 'tutorial':
        return 'from-emerald-500 to-teal-500';
      case 'video':
        return 'from-purple-500 to-pink-500';
      case 'course':
        return 'from-orange-500 to-amber-500';
      default:
        return 'from-slate-500 to-slate-600';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'documentation':
        return 'Documentation';
      case 'tutorial':
        return 'Tutorial';
      case 'video':
        return 'Video';
      case 'course':
        return 'Course';
      default:
        return 'Resource';
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-white mb-4">
            Learning <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">Resources</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Curated collection of the best pandas learning materials on the web
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource, index) => {
            const Icon = getTypeIcon(resource.type);
            return (
              <a
                key={index}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-slate-900/50 backdrop-blur border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/50 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/10"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${getTypeColor(resource.type)} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={`text-xs font-medium px-2 py-1 rounded-full bg-gradient-to-r ${getTypeColor(resource.type)} text-white`}>
                    {getTypeLabel(resource.type)}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {resource.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                  {resource.description}
                </p>
                <div className="flex items-center text-cyan-400 text-sm font-medium">
                  <span>Visit Resource</span>
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </a>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-br from-slate-900 to-slate-950 rounded-3xl p-8 md:p-12 border border-slate-800">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <Code className="w-6 h-6 text-cyan-400" />
            Pro Tips
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-cyan-500/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-cyan-400 font-bold">1</span>
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Practice Daily</h4>
                  <p className="text-slate-400 text-sm">Consistency is key. Spend 15-30 minutes daily coding with pandas.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-violet-500/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-violet-400 font-bold">2</span>
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Read the Docs</h4>
                  <p className="text-slate-400 text-sm">The official documentation is the most reliable source of truth.</p>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-emerald-500/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-emerald-400 font-bold">3</span>
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Build Projects</h4>
                  <p className="text-slate-400 text-sm">Apply your knowledge to real datasets. Kaggle has great datasets.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-orange-500/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-orange-400 font-bold">4</span>
                </div>
                <div>
                  <h4 className="text-white font-medium mb-1">Join Communities</h4>
                  <p className="text-slate-400 text-sm">Learn from others by participating in Stack Overflow and Reddit.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
