import { ipcMain, dialog } from 'electron';
import { DatabaseManager } from './database';
import { ProjectScanner } from './scanner';
import { LLMAnalyzer } from './llm';

const db = new DatabaseManager();
const scanner = new ProjectScanner();
const llm = new LLMAnalyzer();

export function setupIpcHandlers() {
  // Folder management
  ipcMain.handle('add-scan-folder', async (event, folderPath: string) => {
    return db.addScanFolder(folderPath);
  });

  ipcMain.handle('remove-scan-folder', async (event, folderId: number) => {
    return db.removeScanFolder(folderId);
  });

  ipcMain.handle('get-scan-folders', async () => {
    return db.getScanFolders();
  });

  // Project scanning
  ipcMain.handle('scan-projects', async (event, folderId: number) => {
    const folder = await db.getScanFolderById(folderId);
    if (!folder) throw new Error('Folder not found');
    
    const projects = await scanner.scanFolder(folder.path);
    
    // Save projects to database and auto-analyze
    const addedProjects = [];
    for (const project of projects) {
      const addedProject = await db.addProject({
        ...project,
        scanFolderId: folderId,
        gitBranch: project.gitInfo?.branch,
        gitStatus: project.gitInfo?.status,
      });
      addedProjects.push(addedProject);
    }
    
    // Auto-analyze all new projects
    for (const project of addedProjects) {
      try {
        const analysis = await llm.analyzeProject(project as any);
        
        // Validate notes - filter out invalid values
        let validNotes = analysis.notes;
        if (validNotes && typeof validNotes === 'string') {
          validNotes = validNotes.trim();
          if (/^\d+$/.test(validNotes) || validNotes.length < 10 || validNotes === '00') {
            validNotes = undefined;
          }
        } else if (validNotes && typeof validNotes !== 'string') {
          validNotes = undefined;
        }
        
        // Git info already saved during addProject, just update analysis
        db.updateProject(project.id, {
          tags: analysis.tags,
          description: analysis.description,
          category: analysis.category,
          notes: validNotes,
          analyzed: true,
        });
      } catch (error) {
        console.error(`Failed to analyze project ${project.name}:`, error);
      }
    }
    
    return projects;
  });

  ipcMain.handle('get-projects', async (event, filters) => {
    return db.getProjects(filters);
  });

  ipcMain.handle('get-project-by-id', async (event, projectId: number) => {
    return db.getProjectById(projectId);
  });

  // LLM analysis
  ipcMain.handle('analyze-project', async (event, projectId: number) => {
    const project = await db.getProjectById(projectId);
    if (!project) throw new Error('Project not found');
    
    // Refresh git status
    const projectInfo = await scanner.analyzeProject(project.path);
    
    const analysis = await llm.analyzeProject(project as any);
    
    // Validate notes - filter out invalid values
    let validNotes = analysis.notes;
    if (validNotes && typeof validNotes === 'string') {
      validNotes = validNotes.trim();
      // Filter out: pure numbers, "00", very short strings (<10 chars), or strings that are just digits/special chars
      if (/^\d+$/.test(validNotes) || validNotes.length < 10 || validNotes === '00') {
        validNotes = undefined;
      }
    } else if (validNotes && typeof validNotes !== 'string') {
      // If notes is not a string (e.g., object or array), set to undefined
      validNotes = undefined;
    }
    
    // Update project with analysis and git info
    db.updateProject(projectId, {
      tags: analysis.tags,
      description: analysis.description,
      category: analysis.category,
      notes: validNotes,
      gitBranch: projectInfo.gitInfo?.branch,
      gitStatus: projectInfo.gitInfo?.status,
      analyzed: true,
    });
    
    return analysis;
  });

  // Search
  ipcMain.handle('search-projects', async (event, query: string) => {
    return db.searchProjects(query);
  });

  // File dialogs
  ipcMain.handle('select-folder', async () => {
    const result = await dialog.showOpenDialog({
      properties: ['openDirectory'],
    });
    
    if (!result.canceled && result.filePaths.length > 0) {
      return result.filePaths[0];
    }
    
    return null;
  });

  // Open project in Explorer/Finder
  ipcMain.handle('open-in-explorer', async (event, projectPath: string) => {
    const { shell } = require('electron');
    await shell.openPath(projectPath);
  });

  // Backup and Restore
  ipcMain.handle('backup-database', async () => {
    const result = await dialog.showSaveDialog({
      title: 'Sao lưu cơ sở dữ liệu',
      defaultPath: `project-manager-backup-${new Date().toISOString().split('T')[0]}.db`,
      filters: [
        { name: 'Database Files', extensions: ['db'] },
        { name: 'All Files', extensions: ['*'] }
      ]
    });
    
    if (!result.canceled && result.filePath) {
      await db.backup(result.filePath);
      return { success: true, path: result.filePath };
    }
    
    return { success: false };
  });

  ipcMain.handle('restore-database', async () => {
    const result = await dialog.showOpenDialog({
      title: 'Khôi phục cơ sở dữ liệu',
      filters: [
        { name: 'Database Files', extensions: ['db'] },
        { name: 'All Files', extensions: ['*'] }
      ],
      properties: ['openFile']
    });
    
    if (!result.canceled && result.filePaths.length > 0) {
      await db.restore(result.filePaths[0]);
      return { success: true, path: result.filePaths[0] };
    }
    
    return { success: false };
  });

  // Toggle favorite
  ipcMain.handle('toggle-favorite', async (event, projectId: number) => {
    const project = await db.getProjectById(projectId);
    if (!project) throw new Error('Project not found');
    
    await db.updateProject(projectId, { favorite: !project.favorite });
    return !project.favorite;
  });

  // Update custom tags
  ipcMain.handle('update-custom-tags', async (event, projectId: number, customTags: string[]) => {
    await db.updateProject(projectId, { customTags });
  });

  // Update last opened
  ipcMain.handle('mark-project-opened', async (event, projectId: number) => {
    await db.updateProject(projectId, { lastOpened: new Date().toISOString() });
  });

  // Open in IDE
  ipcMain.handle('open-in-vscode', async (event, projectPath: string) => {
    const { exec } = require('child_process');
    exec(`code "${projectPath}"`);
  });

  // Refresh git status
  ipcMain.handle('refresh-git-status', async (event, projectId: number) => {
    const project = await db.getProjectById(projectId);
    if (!project) throw new Error('Project not found');
    
    const projectInfo = await scanner.analyzeProject(project.path as any);
    if (projectInfo.gitInfo) {
      await db.updateProject(projectId, {
        gitBranch: projectInfo.gitInfo.branch,
        gitStatus: projectInfo.gitInfo.status
      });
    }
    
    return await db.getProjectById(projectId);
  });
}
