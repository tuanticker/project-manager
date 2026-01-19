import * as fs from 'fs';
import * as path from 'path';

export interface ProjectInfo {
  name: string;
  path: string;
  type?: string;
  languages: string[];
  fileCount: number;
  packageJson?: any;
  readme?: string;
  mainFiles?: { path: string; content: string; language: string }[];
  gitInfo?: {
    hasGit: boolean;
    remoteUrl?: string;
    branch?: string;
    status?: string;
  };
}

export class ProjectScanner {
  private readonly PROJECT_INDICATORS = [
    'package.json',
    'pom.xml',
    'build.gradle',
    'Cargo.toml',
    'go.mod',
    'requirements.txt',
    'setup.py',
    'Gemfile',
    'composer.json',
    '.git',
  ];

  private readonly LANGUAGE_EXTENSIONS: Record<string, string> = {
    '.js': 'JavaScript',
    '.ts': 'TypeScript',
    '.jsx': 'React',
    '.tsx': 'React TypeScript',
    '.py': 'Python',
    '.java': 'Java',
    '.cs': 'C#',
    '.cpp': 'C++',
    '.c': 'C',
    '.go': 'Go',
    '.rs': 'Rust',
    '.php': 'PHP',
    '.rb': 'Ruby',
    '.swift': 'Swift',
    '.kt': 'Kotlin',
    '.dart': 'Dart',
    '.vue': 'Vue',
    '.html': 'HTML',
    '.css': 'CSS',
    '.scss': 'SCSS',
    '.sql': 'SQL',
  };

  async scanFolder(folderPath: string): Promise<ProjectInfo[]> {
    const projects: ProjectInfo[] = [];
    
    try {
      const entries = fs.readdirSync(folderPath, { withFileTypes: true });
      
      for (const entry of entries) {
        if (!entry.isDirectory()) continue;
        
        const projectPath = path.join(folderPath, entry.name);
        
        // Skip node_modules, .git, etc.
        if (this.shouldSkipFolder(entry.name)) continue;
        
        // Check if this is a project
        if (this.isProject(projectPath)) {
          const projectInfo = await this.analyzeProject(projectPath);
          projects.push(projectInfo);
        }
      }
    } catch (error) {
      console.error(`Error scanning folder ${folderPath}:`, error);
    }
    
    return projects;
  }

  private shouldSkipFolder(folderName: string): boolean {
    const skipList = ['node_modules', '.git', 'dist', 'build', 'target', '.vscode', '.idea'];
    return skipList.includes(folderName) || folderName.startsWith('.');
  }

  private isProject(folderPath: string): boolean {
    try {
      const files = fs.readdirSync(folderPath);
      return this.PROJECT_INDICATORS.some(indicator => files.includes(indicator));
    } catch {
      return false;
    }
  }

  async analyzeProject(projectPath: string): Promise<ProjectInfo> {
    const name = path.basename(projectPath);
    const languages = this.detectLanguages(projectPath);
    const fileCount = this.countFiles(projectPath);
    
    const projectInfo: ProjectInfo = {
      name,
      path: projectPath,
      languages,
      fileCount,
    };

    // Read package.json if exists
    try {
      const packageJsonPath = path.join(projectPath, 'package.json');
      if (fs.existsSync(packageJsonPath)) {
        const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
        projectInfo.packageJson = packageJson;
        projectInfo.type = 'Node.js';
      }
    } catch {}

    // Read README if exists
    try {
      const readmeFiles = ['README.md', 'README.txt', 'README'];
      for (const readmeFile of readmeFiles) {
        const readmePath = path.join(projectPath, readmeFile);
        if (fs.existsSync(readmePath)) {
          projectInfo.readme = fs.readFileSync(readmePath, 'utf-8');
          break;
        }
      }
    } catch {}

    // Check git info
    try {
      const gitPath = path.join(projectPath, '.git');
      if (fs.existsSync(gitPath)) {
        projectInfo.gitInfo = { hasGit: true };
        
        // Try to read remote URL
        const gitConfigPath = path.join(gitPath, 'config');
        if (fs.existsSync(gitConfigPath)) {
          const gitConfig = fs.readFileSync(gitConfigPath, 'utf-8');
          const remoteMatch = gitConfig.match(/url\s*=\s*(.+)/);
          if (remoteMatch) {
            projectInfo.gitInfo.remoteUrl = remoteMatch[1].trim();
          }
        }

        // Try to read current branch
        const headPath = path.join(gitPath, 'HEAD');
        if (fs.existsSync(headPath)) {
          const headContent = fs.readFileSync(headPath, 'utf-8').trim();
          const branchMatch = headContent.match(/ref: refs\/heads\/(.+)/);
          if (branchMatch) {
            projectInfo.gitInfo.branch = branchMatch[1];
          }
        }

        // Get git status (simple check for changes)
        try {
          const { execSync } = require('child_process');
          const status = execSync('git status --porcelain', { 
            cwd: projectPath, 
            encoding: 'utf-8',
            timeout: 2000
          });
          if (status.trim()) {
            const lines = status.trim().split('\n');
            projectInfo.gitInfo.status = `${lines.length} thay đổi`;
          } else {
            projectInfo.gitInfo.status = 'Clean';
          }
        } catch {
          projectInfo.gitInfo.status = 'Unknown';
        }
      }
    } catch {}

    // Read main source files
    projectInfo.mainFiles = this.readMainSourceFiles(projectPath);

    return projectInfo;
  }

  private readMainSourceFiles(projectPath: string): { path: string; content: string; language: string }[] {
    const mainFiles: { path: string; content: string; language: string }[] = [];
    const maxFileSize = 50000; // 50KB max per file
    const maxFiles = 10;

    // Common main file patterns
    const mainFilePatterns = [
      'index.js', 'index.ts', 'main.js', 'main.ts', 'app.js', 'app.ts',
      'index.jsx', 'index.tsx', 'App.jsx', 'App.tsx',
      'main.py', 'app.py', '__init__.py', '__main__.py',
      'Main.java', 'App.java', 'Application.java',
      'main.go', 'main.rs', 'main.cpp', 'main.c',
      'server.js', 'server.ts', 'api.js', 'api.ts'
    ];

    // Common config files
    const configFiles = [
      'package.json', 'tsconfig.json', 'webpack.config.js', 'vite.config.ts',
      'Cargo.toml', 'go.mod', 'pom.xml', 'build.gradle',
      'requirements.txt', 'setup.py', 'Gemfile', 'composer.json'
    ];

    const filesToRead = [...mainFilePatterns, ...configFiles];

    for (const fileName of filesToRead) {
      if (mainFiles.length >= maxFiles) break;

      const filePath = path.join(projectPath, fileName);
      try {
        if (fs.existsSync(filePath)) {
          const stats = fs.statSync(filePath);
          if (stats.size <= maxFileSize) {
            const content = fs.readFileSync(filePath, 'utf-8');
            const ext = path.extname(fileName);
            const language = this.LANGUAGE_EXTENSIONS[ext] || 'Text';
            
            mainFiles.push({
              path: fileName,
              content,
              language
            });
          }
        }
      } catch {}
    }

    // Also read src/ directory entry points
    const srcPath = path.join(projectPath, 'src');
    if (fs.existsSync(srcPath) && mainFiles.length < maxFiles) {
      try {
        const srcFiles = fs.readdirSync(srcPath);
        for (const file of srcFiles.slice(0, 3)) {
          if (mainFiles.length >= maxFiles) break;
          
          const filePath = path.join(srcPath, file);
          const stats = fs.statSync(filePath);
          
          if (stats.isFile() && stats.size <= maxFileSize) {
            const ext = path.extname(file);
            if (this.LANGUAGE_EXTENSIONS[ext]) {
              const content = fs.readFileSync(filePath, 'utf-8');
              mainFiles.push({
                path: `src/${file}`,
                content,
                language: this.LANGUAGE_EXTENSIONS[ext]
              });
            }
          }
        }
      } catch {}
    }

    return mainFiles;
  }

  private detectLanguages(projectPath: string, maxDepth: number = 2): string[] {
    const languageSet = new Set<string>();
    
    const scan = (dir: string, depth: number) => {
      if (depth > maxDepth) return;
      
      try {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        
        for (const entry of entries) {
          if (entry.isDirectory()) {
            if (!this.shouldSkipFolder(entry.name)) {
              scan(path.join(dir, entry.name), depth + 1);
            }
          } else {
            const ext = path.extname(entry.name);
            const language = this.LANGUAGE_EXTENSIONS[ext];
            if (language) {
              languageSet.add(language);
            }
          }
        }
      } catch {}
    };
    
    scan(projectPath, 0);
    return Array.from(languageSet);
  }

  private countFiles(projectPath: string, maxDepth: number = 3): number {
    let count = 0;
    
    const scan = (dir: string, depth: number) => {
      if (depth > maxDepth) return;
      
      try {
        const entries = fs.readdirSync(dir, { withFileTypes: true });
        
        for (const entry of entries) {
          if (entry.isDirectory()) {
            if (!this.shouldSkipFolder(entry.name)) {
              scan(path.join(dir, entry.name), depth + 1);
            }
          } else {
            count++;
          }
        }
      } catch {}
    };
    
    scan(projectPath, 0);
    return count;
  }

  getProjectSummary(project: ProjectInfo): string {
    let summary = `Project: ${project.name}\n`;
    summary += `Path: ${project.path}\n`;
    summary += `Languages: ${project.languages.join(', ')}\n`;
    summary += `Files: ${project.fileCount}\n`;
    
    if (project.packageJson) {
      summary += `\nPackage Info:\n`;
      summary += `- Name: ${project.packageJson.name || 'N/A'}\n`;
      summary += `- Version: ${project.packageJson.version || 'N/A'}\n`;
      summary += `- Description: ${project.packageJson.description || 'N/A'}\n`;
      if (project.packageJson.dependencies) {
        summary += `- Dependencies: ${Object.keys(project.packageJson.dependencies).join(', ')}\n`;
      }
    }
    
    if (project.readme) {
      // Include more README content (up to 3000 chars) for better analysis
      const readmeContent = project.readme.length > 3000 
        ? project.readme.substring(0, 3000) + '...'
        : project.readme;
      summary += `\n=== README CONTENT ===\n${readmeContent}\n`;
    }
    
    if (project.gitInfo?.remoteUrl) {
      summary += `\nGit Remote: ${project.gitInfo.remoteUrl}\n`;
    }

    if (project.mainFiles && project.mainFiles.length > 0) {
      summary += `\n=== MAIN SOURCE FILES ===\n`;
      for (const file of project.mainFiles) {
        summary += `\n--- File: ${file.path} (${file.language}) ---\n`;
        // Truncate very long files
        const content = file.content.length > 2000 
          ? file.content.substring(0, 2000) + '\n... (truncated)'
          : file.content;
        summary += content + '\n';
      }
    }
    
    return summary;
  }
}
