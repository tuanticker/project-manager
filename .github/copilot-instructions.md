# Project Manager - Electron Application

## Project Overview
Ứng dụng Electron để quản lý và tìm kiếm các dự án code trên máy tính với phân tích thông minh bằng LLM.

## Status: ✅ COMPLETED

### Các tính năng đã hoàn thành:
- ✅ Scaffolded Electron + React project structure  
- ✅ Created main process files (main.ts, preload.ts, ipc.ts)
- ✅ Created React frontend with UI components
- ✅ Implemented project scanner (scanner.ts)
- ✅ Integrated LLM analysis with Anthropic Claude (llm.ts)
- ✅ Setup SQLite database using sql.js (database.ts)
- ✅ Installed dependencies and compiled successfully

### Cách chạy ứng dụng:
```bash
# Development mode (recommended)
npm run dev

# Or build and run separately
npm run build
npm start
```

### Cấu hình LLM:
Ứng dụng sử dụng local LLM API (LM Studio) tại `http://127.0.0.1:1234/v1/chat/completions`.

**Yêu cầu**: 
- Cài đặt và chạy LM Studio với model `qwen2.5-coder-7b-instruct`
- Hoặc server LLM tương tự tại port 1234

Nếu LLM server không khả dụng, app vẫn hoạt động với phân tích cơ bản dựa trên package.json và README.
