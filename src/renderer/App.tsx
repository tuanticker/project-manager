import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ProjectGrid } from './components/ProjectGrid';
import { SearchBar } from './components/SearchBar';

declare global {
  interface Window {
    electronAPI: {
      addScanFolder: (folderPath: string) => Promise<any>;
      removeScanFolder: (folderId: number) => Promise<void>;
      getScanFolders: () => Promise<any[]>;
      scanProjects: (folderId: number) => Promise<any[]>;
      getProjects: (filters?: any) => Promise<any[]>;
      getProjectById: (projectId: number) => Promise<any>;
      analyzeProject: (projectId: number) => Promise<any>;
      searchProjects: (query: string) => Promise<any[]>;
      selectFolder: () => Promise<string | null>;
      openInExplorer: (projectPath: string) => Promise<void>;
      backupDatabase: () => Promise<{ success: boolean; path?: string }>;
      restoreDatabase: () => Promise<{ success: boolean; path?: string }>;
      toggleFavorite: (projectId: number) => Promise<boolean>;
      updateCustomTags: (projectId: number, customTags: string[]) => Promise<void>;
      markProjectOpened: (projectId: number) => Promise<void>;
      openInVSCode: (projectPath: string) => Promise<void>;
      refreshGitStatus: (projectId: number) => Promise<any>;
    };
  }
}

interface ScanFolder {
  id: number;
  path: string;
  color: string;
  createdAt: string;
}

interface Project {
  id: number;
  scanFolderId: number;
  name: string;
  path: string;
  description?: string;
  tags?: string[];
  customTags?: string[];
  category?: string;
  languages?: string[];
  fileCount?: number;
  notes?: string;
  favorite?: boolean;
  gitBranch?: string;
  gitStatus?: string;
  lastOpened?: string;
  analyzed: boolean;
}

const App: React.FC = () => {
  const [scanFolders, setScanFolders] = useState<ScanFolder[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [selectedFolderId, setSelectedFolderId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFavorites, setShowFavorites] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadScanFolders();
    loadProjects();
  }, []);

  useEffect(() => {
    // Apply filters when showFavorites or selectedFolderId changes
    applyFilters();
  }, [showFavorites, allProjects, selectedFolderId]);

  const applyFilters = () => {
    let filtered = [...allProjects];
    
    if (showFavorites) {
      filtered = filtered.filter(p => p.favorite);
    }
    
    if (selectedFolderId !== null) {
      filtered = filtered.filter(p => p.scanFolderId === selectedFolderId);
    }
    
    // Sort favorites first
    filtered.sort((a, b) => {
      if (a.favorite && !b.favorite) return -1;
      if (!a.favorite && b.favorite) return 1;
      return 0;
    });
    
    setProjects(filtered);
  };

  const loadScanFolders = async () => {
    try {
      const folders = await window.electronAPI.getScanFolders();
      setScanFolders(folders);
    } catch (error) {
      console.error('Failed to load scan folders:', error);
    }
  };

  const loadProjects = async () => {
    try {
      setLoading(true);
      const projectList = await window.electronAPI.getProjects();
      setAllProjects(projectList);
      setProjects(projectList);
    } catch (error) {
      console.error('Failed to load projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddFolder = async () => {
    try {
      const folderPath = await window.electronAPI.selectFolder();
      if (folderPath) {
        await window.electronAPI.addScanFolder(folderPath);
        await loadScanFolders();
      }
    } catch (error) {
      console.error('Failed to add folder:', error);
    }
  };

  const handleRemoveFolder = async (folderId: number) => {
    try {
      await window.electronAPI.removeScanFolder(folderId);
      await loadScanFolders();
    } catch (error) {
      console.error('Failed to remove folder:', error);
    }
  };

  const handleScanFolder = async (folderId: number) => {
    try {
      setLoading(true);
      await window.electronAPI.scanProjects(folderId);
      await loadProjects();
    } catch (error) {
      console.error('Failed to scan folder:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyzeProject = async (projectId: number) => {
    try {
      await window.electronAPI.analyzeProject(projectId);
      await loadProjects();
      
      // Re-apply current filter after reload
      if (selectedFolderId !== null) {
        const projectList = await window.electronAPI.getProjects();
        setProjects(projectList.filter(p => p.scanFolderId === selectedFolderId));
      }
    } catch (error) {
      console.error('Failed to analyze project:', error);
    }
  };

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      try {
        setLoading(true);
        const results = await window.electronAPI.searchProjects(query);
        setProjects(results);
        setSelectedFolderId(null);
      } catch (error) {
        console.error('Failed to search projects:', error);
      } finally {
        setLoading(false);
      }
    } else {
      if (selectedFolderId) {
        setProjects(allProjects.filter(p => p.scanFolderId === selectedFolderId));
      } else {
        setProjects(allProjects);
      }
    }
  };

  const handleSelectFolder = (folderId: number | null) => {
    setSelectedFolderId(folderId);
    setSearchQuery('');
    if (folderId === null) {
      setProjects(allProjects);
    } else {
      setProjects(allProjects.filter(p => p.scanFolderId === folderId));
    }
  };

  const handleRefresh = () => {
    setSelectedFolderId(null);
    setSearchQuery('');
    loadProjects();
  };

  const handleBackup = async () => {
    try {
      const result = await window.electronAPI.backupDatabase();
      if (result.success) {
        alert(`Sao lưu thành công tại: ${result.path}`);
      }
    } catch (error) {
      console.error('Backup failed:', error);
      alert('Sao lưu thất bại!');
    }
  };

  const handleRestore = async () => {
    if (!confirm('Khôi phục sẽ ghi đè dữ liệu hiện tại. Bạn có chắc chắn?')) {
      return;
    }
    
    try {
      const result = await window.electronAPI.restoreDatabase();
      if (result.success) {
        alert(`Khôi phục thành công từ: ${result.path}`);
        await loadScanFolders();
        await loadProjects();
      }
    } catch (error) {
      console.error('Restore failed:', error);
      alert('Khôi phục thất bại!');
    }
  };

  const handleToggleFavorite = async (projectId: number) => {
    try {
      await window.electronAPI.toggleFavorite(projectId);
      await loadProjects();
      if (selectedFolderId !== null) {
        const projectList = await window.electronAPI.getProjects();
        setProjects(projectList.filter(p => p.scanFolderId === selectedFolderId));
      }
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
    }
  };

  const handleUpdateCustomTags = async (projectId: number, customTags: string[]) => {
    try {
      await window.electronAPI.updateCustomTags(projectId, customTags);
      await loadProjects();
      if (selectedFolderId !== null) {
        const projectList = await window.electronAPI.getProjects();
        setProjects(projectList.filter(p => p.scanFolderId === selectedFolderId));
      }
    } catch (error) {
      console.error('Failed to update custom tags:', error);
    }
  };

  const handleOpenInVSCode = async (projectPath: string) => {
    try {
      await window.electronAPI.openInVSCode(projectPath);
    } catch (error) {
      console.error('Failed to open in VS Code:', error);
      alert('Không thể mở VS Code. Đảm bảo VS Code đã được cài đặt và có trong PATH.');
    }
  };

  return (
    <div className="app">
      <Sidebar
        folders={scanFolders}
        selectedFolderId={selectedFolderId}
        onAddFolder={handleAddFolder}
        onRemoveFolder={handleRemoveFolder}
        onScanFolder={handleScanFolder}
        onSelectFolder={handleSelectFolder}
        onRefresh={handleRefresh}
        onBackup={handleBackup}
        onRestore={handleRestore}
      />
      <div className="main-content">
        <div className="header">
          <SearchBar 
            onSearch={handleSearch} 
            showFavorites={showFavorites}
            onToggleFavorites={() => setShowFavorites(!showFavorites)}
          />
        </div>
        <ProjectGrid
          projects={projects}
          scanFolders={scanFolders}
          loading={loading}
          onOpenInExplorer={(path) => window.electronAPI.openInExplorer(path)}
          onAnalyzeProject={handleAnalyzeProject}
          onToggleFavorite={handleToggleFavorite}
          onUpdateCustomTags={handleUpdateCustomTags}
          onOpenInVSCode={handleOpenInVSCode}
        />
      </div>
    </div>
  );
};

export default App;
