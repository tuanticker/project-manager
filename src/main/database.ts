import initSqlJs, { Database } from 'sql.js';
import * as path from 'path';
import * as fs from 'fs';
import { app } from 'electron';

export interface ScanFolder {
  id: number;
  path: string;
  color: string;
  createdAt: string;
}

export interface Project {
  id: number;
  scanFolderId: number;
  name: string;
  path: string;
  type?: string;
  description?: string;
  category?: string;
  tags?: string[];
  customTags?: string[];
  languages?: string[];
  techStack?: string[];
  fileCount?: number;
  notes?: string;
  favorite?: boolean;
  gitBranch?: string;
  gitStatus?: string;
  lastOpened?: string;
  analyzed: boolean;
  createdAt: string;
  updatedAt: string;
}

export class DatabaseManager {
  private db: Database | null = null;
  private dbPath: string;
  private initialized: boolean = false;

  constructor() {
    const userDataPath = app.getPath('userData');
    this.dbPath = path.join(userDataPath, 'projects.db');
  }

  private async ensureInitialized() {
    if (this.initialized && this.db) return;

    const SQL = await initSqlJs();
    
    // Load existing database or create new one
    if (fs.existsSync(this.dbPath)) {
      const buffer = fs.readFileSync(this.dbPath);
      this.db = new SQL.Database(buffer);
    } else {
      this.db = new SQL.Database();
    }

    this.initialize();
    this.initialized = true;
  }

  private initialize() {
    if (!this.db) return;

    // Create tables
    this.db.run(`
      CREATE TABLE IF NOT EXISTS scan_folders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        path TEXT NOT NULL UNIQUE,
        color TEXT DEFAULT '#3498db',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    this.db.run(`
      CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        scan_folder_id INTEGER NOT NULL,
        name TEXT NOT NULL,
        path TEXT NOT NULL UNIQUE,
        type TEXT,
        description TEXT,
        category TEXT,
        tags TEXT,
        custom_tags TEXT,
        languages TEXT,
        tech_stack TEXT,
        file_count INTEGER,
        notes TEXT,
        favorite BOOLEAN DEFAULT 0,
        git_branch TEXT,
        git_status TEXT,
        last_opened DATETIME,
        analyzed BOOLEAN DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (scan_folder_id) REFERENCES scan_folders(id) ON DELETE CASCADE
      )
    `);

    this.db.run(`CREATE INDEX IF NOT EXISTS idx_projects_name ON projects(name)`);
    this.db.run(`CREATE INDEX IF NOT EXISTS idx_projects_category ON projects(category)`);
    this.db.run(`CREATE INDEX IF NOT EXISTS idx_projects_analyzed ON projects(analyzed)`);
    
    // Migration: Add notes column if it doesn't exist
    try {
      const result = this.db.exec("PRAGMA table_info(projects)");
      if (result.length > 0) {
        const columns = result[0].values.map(row => row[1]); // column name is at index 1
        if (!columns.includes('notes')) {
          console.log('Adding notes column to projects table...');
          this.db.run('ALTER TABLE projects ADD COLUMN notes TEXT');
          console.log('Notes column added successfully');
        }
      }
    } catch (error) {
      console.error('Migration error:', error);
    }

    // Migration: Add color column to scan_folders if it doesn't exist
    try {
      const result = this.db.exec("PRAGMA table_info(scan_folders)");
      if (result.length > 0) {
        const columns = result[0].values.map(row => row[1]);
        if (!columns.includes('color')) {
          console.log('Adding color column to scan_folders table...');
          this.db.run('ALTER TABLE scan_folders ADD COLUMN color TEXT DEFAULT \'#3498db\'');
          
          // Assign random colors to existing folders
          const colors = [
            '#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6',
            '#1abc9c', '#e67e22', '#34495e', '#16a085', '#27ae60',
            '#2980b9', '#8e44ad', '#c0392b', '#d35400', '#7f8c8d'
          ];
          const folders = this.db.exec('SELECT id FROM scan_folders');
          if (folders.length > 0 && folders[0].values.length > 0) {
            folders[0].values.forEach((row: any) => {
              const randomColor = colors[Math.floor(Math.random() * colors.length)];
              this.db!.run('UPDATE scan_folders SET color = ? WHERE id = ?', [randomColor, row[0]]);
            });
          }
          console.log('Color column added and random colors assigned successfully');
        }
      }
    } catch (error) {
      console.error('Migration error:', error);
    }

    // Migration: Add new columns to projects table
    try {
      const result = this.db.exec("PRAGMA table_info(projects)");
      if (result.length > 0) {
        const columns = result[0].values.map(row => row[1]);
        
        if (!columns.includes('custom_tags')) {
          console.log('Adding custom_tags column...');
          this.db.run('ALTER TABLE projects ADD COLUMN custom_tags TEXT');
        }
        if (!columns.includes('favorite')) {
          console.log('Adding favorite column...');
          this.db.run('ALTER TABLE projects ADD COLUMN favorite BOOLEAN DEFAULT 0');
        }
        if (!columns.includes('git_branch')) {
          console.log('Adding git_branch column...');
          this.db.run('ALTER TABLE projects ADD COLUMN git_branch TEXT');
        }
        if (!columns.includes('git_status')) {
          console.log('Adding git_status column...');
          this.db.run('ALTER TABLE projects ADD COLUMN git_status TEXT');
        }
        if (!columns.includes('last_opened')) {
          console.log('Adding last_opened column...');
          this.db.run('ALTER TABLE projects ADD COLUMN last_opened DATETIME');
        }
        
        console.log('New columns migration completed');
      }
    } catch (error) {
      console.error('Migration error:', error);
    }
    
    this.save();
  }

  private save() {
    if (!this.db) return;
    const data = this.db.export();
    fs.writeFileSync(this.dbPath, data);
  }

  // Scan Folder Management
  async addScanFolder(folderPath: string): Promise<ScanFolder> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');

    // Generate random color
    const colors = [
      '#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6',
      '#1abc9c', '#e67e22', '#34495e', '#16a085', '#27ae60',
      '#2980b9', '#8e44ad', '#c0392b', '#d35400', '#7f8c8d'
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    this.db.run('INSERT INTO scan_folders (path, color) VALUES (?, ?)', [folderPath, randomColor]);
    
    const result = this.db.exec('SELECT last_insert_rowid() as id')[0];
    const id = result.values[0][0] as number;
    
    this.save();
    
    return {
      id,
      path: folderPath,
      color: randomColor,
      createdAt: new Date().toISOString(),
    };
  }

  async removeScanFolder(folderId: number): Promise<void> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');

    this.db.run('DELETE FROM scan_folders WHERE id = ?', [folderId]);
    this.save();
  }

  async getScanFolders(): Promise<ScanFolder[]> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');

    const results = this.db.exec('SELECT id, path, color, created_at FROM scan_folders ORDER BY created_at DESC');
    
    if (!results.length || !results[0].values.length) return [];
    
    return results[0].values.map((row: any) => ({
      id: row[0] as number,
      path: row[1] as string,
      color: row[2] as string || '#3498db',
      createdAt: row[3] as string,
    }));
  }

  async getScanFolderById(folderId: number): Promise<ScanFolder | null> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');

    const results = this.db.exec('SELECT id, path, color, created_at FROM scan_folders WHERE id = ?', [folderId]);
    
    if (!results.length || !results[0].values.length) return null;
    
    const row = results[0].values[0];
    return {
      id: row[0] as number,
      path: row[1] as string,
      color: row[2] as string || '#3498db',
      createdAt: row[3] as string,
    };
  }

  // Project Management
  async addProject(projectData: any): Promise<Project> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');

    // Try to insert or update
    const existingResults = this.db.exec(
      'SELECT id FROM projects WHERE path = ?',
      [projectData.path]
    );
    
    if (existingResults.length && existingResults[0].values.length) {
      // Update existing
      const projectId = existingResults[0].values[0][0] as number;
      this.db.run(
        `UPDATE projects SET name = ?, type = ?, file_count = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?`,
        [projectData.name, projectData.type || null, projectData.fileCount || 0, projectId]
      );
      this.save();
      const project = await this.getProjectById(projectId);
      return project!;
    } else {
      // Insert new
      this.db.run(
        `INSERT INTO projects (
          scan_folder_id, name, path, type, description, category,
          tags, custom_tags, languages, tech_stack, file_count, notes, 
          favorite, git_branch, git_status, analyzed
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          projectData.scanFolderId,
          projectData.name,
          projectData.path,
          projectData.type || null,
          projectData.description || null,
          projectData.category || null,
          projectData.tags ? JSON.stringify(projectData.tags) : null,
          projectData.customTags ? JSON.stringify(projectData.customTags) : null,
          projectData.languages ? JSON.stringify(projectData.languages) : null,
          projectData.techStack ? JSON.stringify(projectData.techStack) : null,
          projectData.fileCount || 0,
          projectData.notes || null,
          projectData.favorite ? 1 : 0,
          projectData.gitBranch || null,
          projectData.gitStatus || null,
          projectData.analyzed || false
        ]
      );
      
      const result = this.db.exec('SELECT last_insert_rowid() as id')[0];
      const id = result.values[0][0] as number;
      
      this.save();
      const project = await this.getProjectById(id);
      return project!;
    }
  }

  async updateProject(projectId: number, updates: Partial<Project>): Promise<void> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');

    const fields: string[] = [];
    const values: any[] = [];
    
    if (updates.description !== undefined) {
      fields.push('description = ?');
      values.push(updates.description);
    }
    if (updates.category !== undefined) {
      fields.push('category = ?');
      values.push(updates.category);
    }
    if (updates.tags !== undefined) {
      fields.push('tags = ?');
      values.push(JSON.stringify(updates.tags));
    }
    if (updates.customTags !== undefined) {
      fields.push('custom_tags = ?');
      values.push(JSON.stringify(updates.customTags));
    }
    if (updates.notes !== undefined) {
      fields.push('notes = ?');
      values.push(updates.notes);
    }
    if (updates.favorite !== undefined) {
      fields.push('favorite = ?');
      values.push(updates.favorite ? 1 : 0);
    }
    if (updates.gitBranch !== undefined) {
      fields.push('git_branch = ?');
      values.push(updates.gitBranch);
    }
    if (updates.gitStatus !== undefined) {
      fields.push('git_status = ?');
      values.push(updates.gitStatus);
    }
    if (updates.lastOpened !== undefined) {
      fields.push('last_opened = ?');
      values.push(updates.lastOpened);
    }
    if (updates.analyzed !== undefined) {
      fields.push('analyzed = ?');
      values.push(updates.analyzed ? 1 : 0);
    }
    
    if (fields.length === 0) return;
    
    fields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(projectId);
    
    const sql = `UPDATE projects SET ${fields.join(', ')} WHERE id = ?`;
    this.db.run(sql, values);
    this.save();
  }

  async getProjects(filters?: any): Promise<Project[]> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');

    let sql = `SELECT id, scan_folder_id, name, path, type, description, category, 
               tags, custom_tags, languages, tech_stack, file_count, notes, 
               favorite, git_branch, git_status, last_opened, analyzed, 
               created_at, updated_at FROM projects`;
    const conditions: string[] = [];
    const params: any[] = [];
    
    if (filters?.category) {
      conditions.push('category = ?');
      params.push(filters.category);
    }
    
    if (filters?.analyzed !== undefined) {
      conditions.push('analyzed = ?');
      params.push(filters.analyzed ? 1 : 0);
    }
    
    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }
    
    sql += ' ORDER BY updated_at DESC';
    
    const results = this.db.exec(sql, params);
    
    if (!results.length || !results[0].values.length) return [];
    
    return results[0].values.map((row: any) => this.rowToProject(row));
  }

  async getProjectById(projectId: number): Promise<Project | null> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');

    const results = this.db.exec(
      `SELECT id, scan_folder_id, name, path, type, description, category, 
       tags, custom_tags, languages, tech_stack, file_count, notes, 
       favorite, git_branch, git_status, last_opened, analyzed, 
       created_at, updated_at FROM projects WHERE id = ?`,
      [projectId]
    );
    
    if (!results.length || !results[0].values.length) return null;
    
    return this.rowToProject(results[0].values[0]);
  }

  async searchProjects(query: string): Promise<Project[]> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');

    const searchTerm = `%${query.toLowerCase()}%`;
    
    const results = this.db.exec(
      `SELECT id, scan_folder_id, name, path, type, description, category, 
       tags, custom_tags, languages, tech_stack, file_count, notes, 
       favorite, git_branch, git_status, last_opened, analyzed, 
       created_at, updated_at FROM projects
       WHERE LOWER(name) LIKE ?
          OR LOWER(description) LIKE ?
          OR LOWER(category) LIKE ?
          OR LOWER(tags) LIKE ?
          OR LOWER(languages) LIKE ?
       ORDER BY updated_at DESC`,
      [searchTerm, searchTerm, searchTerm, searchTerm, searchTerm]
    );
    
    if (!results.length || !results[0].values.length) return [];
    
    return results[0].values.map((row: any) => this.rowToProject(row));
  }

  private rowToProject(row: any[]): Project {
    return {
      id: row[0] as number,
      scanFolderId: row[1] as number,
      name: row[2] as string,
      path: row[3] as string,
      type: row[4] as string,
      description: row[5] as string,
      category: row[6] as string,
      tags: row[7] ? JSON.parse(row[7] as string) : [],
      customTags: row[8] ? JSON.parse(row[8] as string) : [],
      languages: row[9] ? JSON.parse(row[9] as string) : [],
      techStack: row[10] ? JSON.parse(row[10] as string) : [],
      fileCount: row[11] as number,
      notes: row[12] as string,
      favorite: row[13] === 1,
      gitBranch: row[14] as string,
      gitStatus: row[15] as string,
      lastOpened: row[16] as string,
      analyzed: row[17] === 1,
      createdAt: row[18] as string,
      updatedAt: row[19] as string,
    };
  }

  close(): void {
    if (this.db) {
      this.save();
      this.db.close();
      this.db = null;
    }
  }

  async backup(destinationPath: string): Promise<void> {
    await this.ensureInitialized();
    if (!this.db) throw new Error('Database not initialized');
    
    const data = this.db.export();
    const fs = require('fs');
    fs.writeFileSync(destinationPath, data);
  }

  async restore(sourcePath: string): Promise<void> {
    const fs = require('fs');
    const SQL = await import('sql.js').then(m => m.default);
    
    if (!fs.existsSync(sourcePath)) {
      throw new Error('Backup file not found');
    }
    
    const buffer = fs.readFileSync(sourcePath);
    this.db = new (await SQL()).Database(buffer);
    this.initialized = true;
    this.save();
  }
}
