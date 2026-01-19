import { contextBridge, ipcRenderer } from 'electron';

contextBridge.exposeInMainWorld('electronAPI', {
  // Folder management
  addScanFolder: (folderPath: string) => ipcRenderer.invoke('add-scan-folder', folderPath),
  removeScanFolder: (folderId: number) => ipcRenderer.invoke('remove-scan-folder', folderId),
  getScanFolders: () => ipcRenderer.invoke('get-scan-folders'),
  
  // Project scanning
  scanProjects: (folderId: number) => ipcRenderer.invoke('scan-projects', folderId),
  getProjects: (filters?: any) => ipcRenderer.invoke('get-projects', filters),
  getProjectById: (projectId: number) => ipcRenderer.invoke('get-project-by-id', projectId),
  
  // LLM analysis
  analyzeProject: (projectId: number) => ipcRenderer.invoke('analyze-project', projectId),
  
  // Search
  searchProjects: (query: string) => ipcRenderer.invoke('search-projects', query),
  
  // File dialogs
  selectFolder: () => ipcRenderer.invoke('select-folder'),
  
  // System
  openInExplorer: (projectPath: string) => ipcRenderer.invoke('open-in-explorer', projectPath),
  
  // Backup & Restore
  backupDatabase: () => ipcRenderer.invoke('backup-database'),
  restoreDatabase: () => ipcRenderer.invoke('restore-database'),

  // New features
  toggleFavorite: (projectId: number) => ipcRenderer.invoke('toggle-favorite', projectId),
  updateCustomTags: (projectId: number, customTags: string[]) => ipcRenderer.invoke('update-custom-tags', projectId, customTags),
  markProjectOpened: (projectId: number) => ipcRenderer.invoke('mark-project-opened', projectId),
  openInVSCode: (projectPath: string) => ipcRenderer.invoke('open-in-vscode', projectPath),
  refreshGitStatus: (projectId: number) => ipcRenderer.invoke('refresh-git-status', projectId),
});
