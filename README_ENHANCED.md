# Project Manager

<div align="center">
  
  ![Project Manager](assets/icon.svg)
  
  ### 🚀 Quản lý dự án code thông minh với AI
  
  [![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
  [![Electron](https://img.shields.io/badge/Electron-28.1.3-47848F?logo=electron)](https://www.electronjs.org/)
  [![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react)](https://reactjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.3.3-3178C6?logo=typescript)](https://www.typescriptlang.org/)
  
  Tự động quét, phân tích và tổ chức hàng trăm dự án code trên máy tính
  
  [Features](#-tính-năng-chính) • [Installation](#-cài-đặt) • [Usage](#-cách-sử-dụng) • [Contributing](CONTRIBUTING.md)
  
</div>

---

## 📋 Mục lục

- [Tính năng chính](#-tính-năng-chính)
- [Lợi ích](#-lợi-ích)
- [Cài đặt](#-cài-đặt)
- [Cấu hình](#-cấu-hình)
- [Cách sử dụng](#-cách-sử-dụng)
- [Công nghệ](#️-công-nghệ-sử-dụng)
- [Development](#-development)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Tính năng chính

<table>
<tr>
<td width="50%">

### 🔍 **Quét & Phân tích thông minh**
- 🗂️ Quản lý nhiều thư mục với màu sắc phân loại
- 📊 Tự động nhận diện 10+ loại project
- 🤖 AI phân tích README tạo mô tả chi tiết
- 📝 Thống kê: files, languages, tech stack

</td>
<td width="50%">

### ⭐ **Quản lý & Tổ chức**
- ⭐ Đánh dấu projects yêu thích
- 🏷️ Custom tags tùy chỉnh
- 📌 Ghi chú riêng cho project
- 🗂️ Category tự động từ AI

</td>
</tr>
<tr>
<td width="50%">

### 🔎 **Tìm kiếm mạnh mẽ**
- 🔍 Full-text search
- 📁 Lọc theo folder
- ⭐ Lọc yêu thích
- 🎯 Multi-filter kết hợp

</td>
<td width="50%">

### 🛠️ **Tích hợp công cụ**
- 💻 Mở trong VS Code (1-click)
- 🌿 Git status realtime
- 📂 File Explorer
- ⚡ Terminal, analyze nhanh

</td>
</tr>
</table>

### 💾 **Dữ liệu & An toàn**
- 🗄️ SQLite local - không cần cloud
- 💾 Backup/Restore dễ dàng
- 🔄 Auto-refresh git status
- 🚀 Xử lý hàng ngàn projects

---

## 🎯 Lợi ích

<table>
<tr>
<th>👨‍💻 Developers</th>
<th>👥 Teams</th>
<th>💼 Freelancers</th>
</tr>
<tr>
<td valign="top">

- ⏱️ **Tiết kiệm thời gian**  
  Không lục lọi folder tìm project cũ

- 🧠 **Nhớ lại nhanh**  
  AI mô tả rõ context sau nhiều tháng

- 🎨 **Tổ chức khoa học**  
  Quản lý hàng trăm projects dễ dàng

- 🔄 **Sync môi trường**  
  Backup/restore khi đổi máy

</td>
<td valign="top">

- 📚 **Knowledge base**  
  Catalog đầy đủ projects/modules

- 🤝 **Onboarding**  
  Người mới tìm hiểu projects nhanh

- 🎓 **Learning**  
  Tìm projects tham khảo theo tech

- 🔍 **Code reuse**  
  Dễ dàng tìm lại solutions

</td>
<td valign="top">

- 💼 **Portfolio**  
  Quản lý tất cả projects đã làm

- 🔍 **Quick reference**  
  Tìm lại code cũ tái sử dụng

- 📊 **Statistics**  
  Thống kê tech stack & kinh nghiệm

- 💡 **Idea bank**  
  Lưu trữ và tổ chức ý tưởng

</td>
</tr>
</table>

---

## 📥 Cài đặt

### Prerequisites

- **Node.js** 18.x hoặc 20.x
- **Git** (cho git integration)
- **VS Code** (optional, cho VS Code integration)
- **LM Studio** hoặc local LLM server (optional, cho AI analysis)

### Quick Start

```bash
# Clone repository
git clone https://github.com/tuanticker/project-manager.git
cd project-manager

# Install dependencies
npm install

# Run in development mode
npm run dev
```

### Build & Package

```bash
# Build application
npm run build

# Package for distribution
npm run package

# Tìm file cài đặt trong folder release/
```

---

## ⚙️ Cấu hình

### LLM API Local (LM Studio)

Ứng dụng sử dụng local LLM tại `http://127.0.0.1:1234/v1/chat/completions`

**Cài đặt LM Studio:**

1. Download [LM Studio](https://lmstudio.ai/)
2. Tải model: `qwen2.5-coder-7b-instruct`
3. Start server tại port 1234
4. App sẽ tự động kết nối

> **Lưu ý:** Nếu không có LLM server, app vẫn hoạt động với phân tích cơ bản từ package.json và README.

### Database Location

Database được lưu tại:
- **Windows:** `%APPDATA%\project-manager\projects.db`
- **macOS:** `~/Library/Application Support/project-manager/projects.db`
- **Linux:** `~/.config/project-manager/projects.db`

---

## 🎮 Cách sử dụng

### 1️⃣ Thêm thư mục scan

```
Click "Add Folder" → Chọn thư mục chứa projects → Chọn màu (optional)
```

### 2️⃣ Quét projects

```
Click "Scan" → App tự động quét tất cả projects trong thư mục
```

### 3️⃣ Phân tích với AI

```
Click "Analyze" trên project → LLM phân tích và tạo mô tả chi tiết
```

### 4️⃣ Quản lý projects

- **⭐ Favorite:** Click ngôi sao để đánh dấu quan trọng
- **🏷️ Tags:** Click để thêm custom tags
- **📝 Notes:** Thêm ghi chú riêng
- **💻 VS Code:** Click icon để mở project
- **🌿 Git:** Xem branch và uncommitted changes

### 5️⃣ Tìm kiếm

```
Gõ từ khóa → Tìm trong tên, mô tả, tags, tech stack
```

### 6️⃣ Backup/Restore

```
Menu → Backup Database → Lưu file .db
Menu → Restore Database → Chọn file backup
```

---

## 🛠️ Công nghệ sử dụng

| Category | Technologies |
|----------|-------------|
| **Framework** | ![Electron](https://img.shields.io/badge/Electron-28.1.3-47848F?logo=electron) ![React](https://img.shields.io/badge/React-18.2.0-61DAFB?logo=react) |
| **Language** | ![TypeScript](https://img.shields.io/badge/TypeScript-5.3.3-3178C6?logo=typescript) |
| **Build Tool** | ![Vite](https://img.shields.io/badge/Vite-5.0.11-646CFF?logo=vite) |
| **Database** | ![SQLite](https://img.shields.io/badge/SQLite-sql.js-003B57?logo=sqlite) |
| **AI/LLM** | Local LLM (Qwen2.5-Coder via LM Studio) |
| **Icons** | Lucide React |

### Cấu trúc Project

```
project-manager/
├── 📁 src/
│   ├── 📁 main/              # Electron main process
│   │   ├── main.ts           # Entry point
│   │   ├── preload.ts        # Preload script (security)
│   │   ├── ipc.ts            # IPC handlers
│   │   ├── database.ts       # SQLite operations
│   │   ├── scanner.ts        # Project scanner
│   │   └── llm.ts            # LLM analyzer
│   └── 📁 renderer/          # React frontend
│       ├── App.tsx           # Main component
│       ├── 📁 components/    # UI components
│       │   ├── Sidebar.tsx
│       │   ├── SearchBar.tsx
│       │   └── ProjectGrid.tsx
│       └── styles.css        # Global styles
├── 📁 assets/                # Icons and images
├── 📁 dist/                  # Build output
├── 📄 package.json
├── 📄 tsconfig.json
└── 📄 README.md
```

---

## 👨‍💻 Development

### Setup Development Environment

```bash
# Install dependencies
npm install

# Run in dev mode (with hot reload)
npm run dev

# Build only
npm run build

# Run production build
npm start
```

### Debug

```bash
# Enable DevTools (thêm vào main.ts)
mainWindow.webContents.openDevTools()

# View logs
console.log trong renderer
console.log trong main process (terminal)
```

### Testing

```bash
# Lint code
npm run lint

# Type check
npx tsc --noEmit
```

---

## 🤝 Contributing

Contributions are welcome! Xem [CONTRIBUTING.md](CONTRIBUTING.md) để biết thêm chi tiết.

### Quick Contributing Guide

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add: AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

### Areas for Contribution

- 🐛 Bug fixes
- ✨ New features
- 📝 Documentation
- 🌍 Translations
- 🎨 UI/UX improvements
- 🧪 Tests

---

## 📝 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Electron](https://www.electronjs.org/) - Desktop app framework
- [React](https://reactjs.org/) - UI library
- [LM Studio](https://lmstudio.ai/) - Local LLM server
- [Qwen2.5-Coder](https://github.com/QwenLM/Qwen2.5-Coder) - AI model
- [Lucide](https://lucide.dev/) - Beautiful icons
- [sql.js](https://sql.js.org/) - SQLite in browser

---

## 📧 Contact

- **Issues:** [GitHub Issues](https://github.com/tuanticker/project-manager/issues)
- **Discussions:** [GitHub Discussions](https://github.com/tuanticker/project-manager/discussions)
- **Email:** tuanticker@gmail.com

---

<div align="center">
  
**⭐ Star this repo if you find it useful!**

Made with ❤️ by developers, for developers

</div>
