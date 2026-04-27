import { create } from 'zustand';

export interface Lesson {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  code: string;
  explanation: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  icon: string;
  lessons: Lesson[];
}

const courses: Course[] = [
  {
    id: 'intro',
    title: 'Pandas 基础入门',
    description: '学习Pandas的核心概念和基本操作',
    icon: '📊',
    lessons: [
      {
        id: 'intro-1',
        title: 'Series 和 DataFrame',
        description: '了解Pandas的两个核心数据结构',
        difficulty: 'beginner',
        code: `import pandas as pd
import numpy as np

# 创建 Series
s = pd.Series([1, 3, 5, np.nan, 6, 8])
print("Series:")
print(s)
print()

# 创建 DataFrame
dates = pd.date_range('20230101', periods=6)
df = pd.DataFrame(np.random.randn(6, 4), index=dates, columns=list('ABCD'))
print("DataFrame:")
print(df)`,
        explanation: 'Series是一维标记数组，DataFrame是二维表格型数据结构。'
      },
      {
        id: 'intro-2',
        title: '数据查看和选择',
        description: '学习如何查看和选择数据',
        difficulty: 'beginner',
        code: `import pandas as pd
import numpy as np

dates = pd.date_range('20230101', periods=6)
df = pd.DataFrame(np.random.randn(6, 4), index=dates, columns=list('ABCD'))

print("前3行:")
print(df.head(3))
print()

print("列A:")
print(df['A'])
print()

print("通过位置选择第2行:")
print(df.iloc[1])`,
        explanation: '使用head()查看前几行，使用[]选择列，iloc通过位置选择。'
      }
    ]
  },
  {
    id: 'data-loading',
    title: '数据加载和清洗',
    description: '学习如何加载数据和处理缺失值',
    icon: '🧹',
    lessons: [
      {
        id: 'data-1',
        title: '处理缺失值',
        description: '学习如何识别和处理缺失数据',
        difficulty: 'intermediate',
        code: `import pandas as pd
import numpy as np

# 创建包含缺失值的DataFrame
df = pd.DataFrame({
    'A': [1, 2, np.nan, 4, 5],
    'B': [np.nan, 2, 3, np.nan, 5],
    'C': [1, 2, 3, 4, 5]
})

print("原始数据:")
print(df)
print()

print("删除包含NaN的行:")
print(df.dropna())
print()

print("用0填充NaN:")
print(df.fillna(0))`,
        explanation: '使用dropna()删除缺失值，fillna()填充缺失值。'
      }
    ]
  },
  {
    id: 'data-manipulation',
    title: '数据操作和转换',
    description: '学习数据过滤、排序和分组操作',
    icon: '⚙️',
    lessons: [
      {
        id: 'manip-1',
        title: '数据过滤和排序',
        description: '学习如何筛选和排序数据',
        difficulty: 'intermediate',
        code: `import pandas as pd

data = {
    'Name': ['Alice', 'Bob', 'Charlie', 'David', 'Eve'],
    'Age': [25, 30, 35, 40, 45],
    'Score': [85, 70, 95, 60, 90]
}
df = pd.DataFrame(data)

print("原始数据:")
print(df)
print()

print("分数大于80:")
print(df[df['Score'] > 80])
print()

print("按分数降序排序:")
print(df.sort_values('Score', ascending=False))`,
        explanation: '使用布尔索引过滤数据，sort_values排序数据。'
      },
      {
        id: 'manip-2',
        title: '分组聚合',
        description: '学习groupby和聚合函数',
        difficulty: 'advanced',
        code: `import pandas as pd

data = {
    'Category': ['A', 'B', 'A', 'B', 'A', 'B'],
    'Value': [10, 20, 15, 25, 12, 22],
    'Count': [1, 2, 3, 4, 5, 6]
}
df = pd.DataFrame(data)

print("原始数据:")
print(df)
print()

print("按Category分组并计算平均值:")
print(df.groupby('Category').mean())
print()

print("多个聚合函数:")
print(df.groupby('Category').agg({'Value': ['mean', 'sum'], 'Count': 'sum'}))`,
        explanation: 'groupby用于分组数据，agg可以应用多个聚合函数。'
      }
    ]
  }
];

interface CourseStore {
  courses: Course[];
  currentCourseId: string | null;
  currentLessonId: string | null;
  setCurrentCourse: (courseId: string) => void;
  setCurrentLesson: (lessonId: string) => void;
  getCurrentCourse: () => Course | undefined;
  getCurrentLesson: () => Lesson | undefined;
}

export const useCourseStore = create<CourseStore>((set, get) => ({
  courses,
  currentCourseId: courses[0]?.id || null,
  currentLessonId: courses[0]?.lessons[0]?.id || null,
  
  setCurrentCourse: (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    set({ 
      currentCourseId: courseId,
      currentLessonId: course?.lessons[0]?.id || null
    });
  },
  
  setCurrentLesson: (lessonId: string) => set({ currentLessonId: lessonId }),
  
  getCurrentCourse: () => {
    const { courses, currentCourseId } = get();
    return courses.find(c => c.id === currentCourseId);
  },
  
  getCurrentLesson: () => {
    const course = get().getCurrentCourse();
    return course?.lessons.find(l => l.id === get().currentLessonId);
  }
}));
