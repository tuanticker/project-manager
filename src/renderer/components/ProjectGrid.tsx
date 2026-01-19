import React, { useState } from 'react';
import { Sparkles, Folder, Code, FileText, FolderOpen, Star, GitBranch, Tag, Terminal } from 'lucide-react';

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
  analyzed: boolean;
}

interface ProjectGridProps {
  projects: Project[];
  scanFolders: any[];
  loading: boolean;
  onAnalyzeProject: (projectId: number) => void;
  onOpenInExplorer: (path: string) => void;
  onToggleFavorite: (projectId: number) => void;
  onUpdateCustomTags: (projectId: number, tags: string[]) => void;
  onOpenInVSCode: (path: string) => void;
}

export const ProjectGrid: React.FC<ProjectGridProps> = ({
  projects,
  scanFolders,
  loading,
  onAnalyzeProject,
  onOpenInExplorer,
  onToggleFavorite,
  onUpdateCustomTags,
  onOpenInVSCode,
}) => {
  const [editingTags, setEditingTags] = useState<number | null>(null);
  const [tagInput, setTagInput] = useState('');
  if (loading) {
    return <div className="loading">Đang tải dự án...</div>;
  }

  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <h3>Không tìm thấy dự án</h3>
        <p>Thêm thư mục quét và quét để tìm các dự án</p>
      </div>
    );
  }

  return (
    <div className="project-grid">
      {projects.map((project) => {
        const folder = scanFolders.find(f => f.id === project.scanFolderId);
        const folderName = folder ? folder.path.split('\\').pop() || folder.path : 'Unknown';
        const folderColor = folder?.color || '#7f8c8d';
        
        return (
        <div key={project.id} className="project-card">
          <div className="project-header">
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <button
                  onClick={() => onToggleFavorite(project.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '2px',
                    color: project.favorite ? '#f39c12' : '#95a5a6'
                  }}
                  title={project.favorite ? 'Bỏ yêu thích' : 'Yêu thích'}
                >
                  <Star size={18} fill={project.favorite ? '#f39c12' : 'none'} />
                </button>
                <span style={{
                  background: folderColor,
                  color: 'white',
                  padding: '2px 8px',
                  borderRadius: '10px',
                  fontSize: '11px',
                  fontWeight: '600'
                }}>
                  {folderName}
                </span>
                {project.gitBranch && (
                  <span style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    color: '#7f8c8d',
                    fontSize: '11px'
                  }}>
                    <GitBranch size={12} />
                    {project.gitBranch}
                    {project.gitStatus && project.gitStatus !== 'Clean' && (
                      <span style={{ color: '#e74c3c' }}>• {project.gitStatus}</span>
                    )}
                  </span>
                )}
              </div>
              <div className="project-name">
                <Folder size={16} style={{ marginRight: '8px', display: 'inline', verticalAlign: 'middle' }} />
                {project.name}
              </div>
              <div className="project-path" title={project.path}>{project.path}</div>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                className="btn"
                onClick={() => onOpenInVSCode(project.path)}
                style={{ padding: '6px 12px', fontSize: '12px', background: '#007acc', color: 'white' }}
                title="Mở trong VS Code"
              >
                <Terminal size={14} />
              </button>
              <button
                className="btn btn-primary"
                onClick={() => onOpenInExplorer(project.path)}
                style={{ padding: '6px 12px', fontSize: '12px' }}
                title="Mở trong Explorer"
              >
                <FolderOpen size={14} />
              </button>
              <button
                className="btn btn-primary"
                onClick={() => onAnalyzeProject(project.id)}
                style={{ padding: '6px 12px', fontSize: '12px' }}
                title={project.analyzed ? 'Phân tích lại' : 'Phân tích'}
              >
                <Sparkles size={14} style={{ marginRight: '4px', display: 'inline' }} />
                {project.analyzed ? 'Phân tích lại' : 'Phân tích'}
              </button>
            </div>
          </div>

          {project.description && (
            <div className="project-description">{project.description}</div>
          )}

          {project.category && (
            <div style={{ marginBottom: '8px' }}>
              <span style={{ 
                background: '#3498db', 
                color: 'white', 
                padding: '4px 10px', 
                borderRadius: '12px', 
                fontSize: '12px',
                fontWeight: '600'
              }}>
                {project.category}
              </span>
            </div>
          )}

          {project.tags && project.tags.length > 0 && (
            <div className="project-tags">
              {project.tags.map((tag, index) => (
                <span key={index} className="tag">{tag}</span>
              ))}
            </div>
          )}

          {/* Custom Tags */}
          <div style={{ marginTop: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <Tag size={14} style={{ color: '#95a5a6' }} />
              {project.customTags && project.customTags.length > 0 && (
                project.customTags.map((tag, index) => (
                  <span
                    key={index}
                    style={{
                      background: '#9b59b6',
                      color: 'white',
                      padding: '2px 8px',
                      borderRadius: '10px',
                      fontSize: '11px',
                      fontWeight: '500',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px'
                    }}
                  >
                    {tag}
                    <button
                      onClick={() => {
                        const newTags = project.customTags!.filter((_, i) => i !== index);
                        onUpdateCustomTags(project.id, newTags);
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'white',
                        cursor: 'pointer',
                        padding: 0,
                        fontSize: '14px',
                        lineHeight: '1'
                      }}
                    >
                      ×
                    </button>
                  </span>
                ))
              )}
              {editingTags === project.id ? (
                <div style={{ display: 'flex', gap: '4px' }}>
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter' && tagInput.trim()) {
                        const newTags = [...(project.customTags || []), tagInput.trim()];
                        onUpdateCustomTags(project.id, newTags);
                        setTagInput('');
                        setEditingTags(null);
                      }
                    }}
                    placeholder="Nhập tag..."
                    style={{
                      padding: '2px 8px',
                      fontSize: '11px',
                      borderRadius: '4px',
                      border: '1px solid #ddd',
                      width: '100px'
                    }}
                    autoFocus
                  />
                  <button
                    onClick={() => {
                      setEditingTags(null);
                      setTagInput('');
                    }}
                    style={{
                      padding: '2px 6px',
                      fontSize: '11px',
                      background: '#95a5a6',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Hủy
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setEditingTags(project.id)}
                  style={{
                    padding: '2px 8px',
                    fontSize: '11px',
                    background: '#ecf0f1',
                    border: '1px dashed #bdc3c7',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    color: '#7f8c8d'
                  }}
                  title="Thêm tag"
                >
                  + Tag
                </button>
              )}
            </div>
          </div>

          {project.notes && (
            <div style={{
              marginTop: '12px',
              padding: '10px',
              background: '#f8f9fa',
              borderRadius: '6px',
              fontSize: '13px',
              color: '#555',
              borderLeft: '3px solid #3498db'
            }}>
              <strong style={{ color: '#2c3e50' }}>Ghi chú:</strong> {project.notes}
            </div>
          )}

          <div className="project-meta">
            {project.languages && project.languages.length > 0 && (
              <span>
                <Code size={14} style={{ marginRight: '4px', display: 'inline', verticalAlign: 'middle' }} />
                {project.languages.join(', ')}
              </span>
            )}
            {project.fileCount && (
              <span>
                <FileText size={14} style={{ marginRight: '4px', display: 'inline', verticalAlign: 'middle' }} />
                {project.fileCount} files
              </span>
            )}
          </div>
        </div>
        );
      })}
    </div>
  );
};
