## 1. Architecture Design
```mermaid
graph TB
    subgraph "Frontend (React)"
        A[App]
        B[Pages]
        C[Components]
        D[Code Editor]
    end
    
    subgraph "Backend (Express)"
        E[API Routes]
        F[Code Execution]
        G[Sandbox]
    end
    
    subgraph "External Services"
        H[Pyodide]
    end
    
    A --> B
    B --> C
    B --> D
    D --> E
    E --> F
    F --> G
    G --> H
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + TailwindCSS@3 + Vite + Zustand
- Initialization Tool: vite-init
- Backend: Express@4 + TypeScript
- Code Execution: Pyodide (在浏览器中运行Python)
- Code Editor: react-simple-code-editor

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页 - 英雄区域、课程介绍 |
| /courses | 课程页面 - 课程列表、代码编辑器 |
| /practice | 练习页面 - 实战练习 |
| /resources | 资源页面 - 学习资源 |

## 4. API Definitions (if backend exists)
```typescript
// 代码执行请求
interface ExecuteCodeRequest {
  code: string;
}

// 代码执行响应
interface ExecuteCodeResponse {
  success: boolean;
  output: string;
  error?: string;
  executionTime: number;
}
```

## 5. Server Architecture Diagram (if backend exists)
```mermaid
graph LR
    A[API Controller] --> B[Code Execution Service]
    B --> C[Pyodide Sandbox]
    C --> D[Result Parser]
```

## 6. Data Model (if applicable)
不适用 - 无需数据库
