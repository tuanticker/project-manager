import { ProjectInfo, ProjectScanner } from './scanner';

export interface ProjectAnalysis {
  tags: string[];
  description: string;
  category: string;
  techStack: string[];
  purpose?: string;
  notes?: string;
}

export class LLMAnalyzer {
  private apiUrl: string = 'http://127.0.0.1:1234/v1/chat/completions';
  private model: string = 'qwen2.5-coder-7b-instruct';
  private scanner: ProjectScanner;

  constructor() {
    this.scanner = new ProjectScanner();
  }

  async analyzeProject(project: ProjectInfo): Promise<ProjectAnalysis> {
    try {
      const projectSummary = this.scanner.getProjectSummary(project);
      
      const prompt = `Phân tích dự án code này và cung cấp thông tin có cấu trúc để quản lý và tìm kiếm.

${projectSummary}

YÊU CẦU PHÂN TÍCH:
- ƯU TIÊN đọc kỹ nội dung README để hiểu mục đích và tính năng chính của dự án
- Mô tả phải CỤ THỂ, dựa trên README và source code, KHÔNG dùng mô tả chung chung
- Ghi chú phải nêu rõ các tính năng/kiến trúc quan trọng tìm thấy trong README hoặc code

Vui lòng trả về JSON với:
1. "tags": Mảng các từ khóa/công nghệ liên quan BẰNG TIẾNG VIỆT (ví dụ: ["web", "api", "cơ sở dữ liệu", "học máy"])
2. "description": Mô tả CỤ THỂ 2-3 câu BẰNG TIẾNG VIỆT về dự án này làm gì, dựa trên README (KHÔNG viết chung chung như "ứng dụng web")
3. "category": Danh mục chính BẰNG TIẾNG VIỆT (ví dụ: "Ứng dụng Web", "Công cụ CLI", "Thư viện", "Ứng dụng Mobile", "Khoa học Dữ liệu", "DevOps")
4. "techStack": Các công nghệ chính được sử dụng (giữ nguyên tên tiếng Anh, ví dụ: ["React", "Node.js", "PostgreSQL"])
5. "purpose": Mục đích chính hoặc use case của dự án BẰNG TIẾNG VIỆT (dựa trên README)
6. "notes": Các tính năng chính, kiến trúc, hoặc điểm đặc biệt của dự án BẰNG TIẾNG VIỆT (3-5 câu, dựa trên README và code)

TRẢ VỀ CHỈ JSON, KHÔNG CÓ TEXT KHÁC. TẤT CẢ MÔ TẢ PHẢI BẰNG TIẾNG VIỆT VÀ CỤ THỂ.`;

      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: this.model,
          messages: [
            {
              role: 'system',
              content: 'Bạn là trợ lý phân tích code chuyên nghiệp. Luôn trả về JSON hợp lệ. Ưu tiên đọc README để hiểu dự án. Tất cả mô tả phải bằng tiếng Việt, CỤ THỂ và DỰA TRÊN NỘI DUNG THỰC TẾ, tránh mô tả chung chung.',
            },
            {
              role: 'user',
              content: prompt,
            },
          ],
          temperature: 0.7,
          max_tokens: 1024,
          stream: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;
      
      if (content) {
        // Extract JSON from markdown code blocks if present
        let jsonText = content.trim();
        const jsonMatch = jsonText.match(/```(?:json)?\s*(\{[\s\S]*\})\s*```/);
        if (jsonMatch) {
          jsonText = jsonMatch[1];
        }
        
        const analysis = JSON.parse(jsonText);
        return analysis;
      }

      return this.basicAnalysis(project);
    } catch (error) {
      console.error('LLM analysis failed, using basic analysis:', error);
      return this.basicAnalysis(project);
    }
  }

  private basicAnalysis(project: ProjectInfo): ProjectAnalysis {
    const tags: string[] = [...project.languages];
    let category = 'Application';
    const techStack = [...project.languages];
    
    // Determine category from package.json
    if (project.packageJson) {
      const deps = {
        ...project.packageJson.dependencies,
        ...project.packageJson.devDependencies,
      };
      
      if (deps['react'] || deps['vue'] || deps['@angular/core']) {
        category = 'Web Application';
        if (deps['react']) techStack.push('React');
        if (deps['vue']) techStack.push('Vue');
        if (deps['@angular/core']) techStack.push('Angular');
      } else if (deps['express'] || deps['fastify'] || deps['koa']) {
        category = 'Backend API';
        tags.push('api', 'backend');
      } else if (deps['electron']) {
        category = 'Desktop Application';
        tags.push('desktop', 'electron');
      }
      
      // Add common frameworks to tech stack
      if (deps['typescript']) techStack.push('TypeScript');
      if (deps['tailwindcss']) techStack.push('TailwindCSS');
      if (deps['next']) techStack.push('Next.js');
      if (deps['vite']) techStack.push('Vite');
    }
    
    // Description from package.json or README
    let description = project.packageJson?.description || '';
    if (!description && project.readme) {
      // Extract first paragraph from README
      const lines = project.readme.split('\n').filter(l => l.trim());
      for (const line of lines) {
        if (line.length > 20 && !line.startsWith('#')) {
          description = line.substring(0, 200);
          break;
        }
      }
    }
    
    if (!description) {
      description = `${category} project using ${project.languages.join(', ')}`;
    }

    return {
      tags: Array.from(new Set(tags.map(t => t.toLowerCase()))),
      description,
      category,
      techStack: Array.from(new Set(techStack)),
      purpose: category,
    };
  }
}
