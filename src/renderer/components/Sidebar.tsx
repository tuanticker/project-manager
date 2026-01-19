import React from 'react';
import { FolderPlus, Trash2, Search, RefreshCw, Download, Upload } from 'lucide-react';

interface ScanFolder {
  id: number;
  path: string;
  color: string;
  createdAt: string;
}

interface SidebarProps {
  folders: ScanFolder[];
  selectedFolderId: number | null;
  onAddFolder: () => void;
  onRemoveFolder: (folderId: number) => void;
  onScanFolder: (folderId: number) => void;
  onSelectFolder: (folderId: number | null) => void;
  onRefresh: () => void;
  onBackup: () => void;
  onRestore: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  folders,
  selectedFolderId,
  onAddFolder,
  onRemoveFolder,
  onScanFolder,
  onSelectFolder,
  onRefresh,
  onBackup,
  onRestore,
}) => {
  return (
    <div className="sidebar">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ margin: 0 }}>Thư mục quét</h2>
        <button 
          className="btn btn-primary" 
          onClick={onRefresh}
          style={{ padding: '6px 10px' }}
          title="Làm mới"
        >
          <RefreshCw size={16} />
        </button>
      </div>
      <button className="btn btn-primary" onClick={onAddFolder} style={{ width: '100%', marginBottom: '20px' }}>
        <FolderPlus size={16} style={{ marginRight: '8px', display: 'inline' }} />
        Thêm thư mục
      </button>

      <ul className="folder-list">
        {folders.map((folder) => (
          <li 
            key={folder.id} 
            className="folder-item"
            onClick={() => onSelectFolder(selectedFolderId === folder.id ? null : folder.id)}
            style={{
              cursor: 'pointer',
              borderLeft: `4px solid ${folder.color}`,
              background: selectedFolderId === folder.id ? '#3d566e' : '#34495e',
              position: 'relative'
            }}
          >
            <div style={{ 
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: '4px',
              background: folder.color
            }} />
            <div style={{ flex: 1, minWidth: 0, paddingLeft: '8px' }}>
              <div className="folder-path" title={folder.path}>
                {folder.path}
              </div>
              <div className="action-buttons" style={{ marginTop: '8px' }}>
                <button
                  className="btn btn-success"
                  onClick={() => onScanFolder(folder.id)}
                  style={{ fontSize: '12px', padding: '4px 8px' }}
                >
                  <Search size={12} style={{ marginRight: '4px', display: 'inline' }} />
                  Quét
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => onRemoveFolder(folder.id)}
                  style={{ marginLeft: '8px' }}
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {folders.length === 0 && (
        <div style={{ textAlign: 'center', color: '#95a5a6', marginTop: '40px', fontSize: '14px' }}>
          Chưa có thư mục nào
        </div>
      )}

      <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '1px solid #34495e' }}>
        <h3 style={{ fontSize: '14px', marginBottom: '12px', color: '#ecf0f1' }}>Sao lưu & Khôi phục</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn btn-success" 
            onClick={onBackup}
            style={{ flex: 1, fontSize: '12px', padding: '8px' }}
            title="Sao lưu dữ liệu"
          >
            <Download size={14} style={{ marginRight: '4px', display: 'inline' }} />
            Sao lưu
          </button>
          <button 
            className="btn" 
            onClick={onRestore}
            style={{ 
              flex: 1, 
              fontSize: '12px', 
              padding: '8px',
              background: '#e67e22',
              color: 'white'
            }}
            title="Khôi phục dữ liệu"
          >
            <Upload size={14} style={{ marginRight: '4px', display: 'inline' }} />
            Khôi phục
          </button>
        </div>
      </div>
    </div>
  );
};
