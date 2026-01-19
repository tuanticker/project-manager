# Project Manager

<div align="center">
  <img src="assets/icon.png" alt="Project Manager Logo" width="128" height="128">
  <h3>Ứng dụng quản lý dự án code với AI thông minh</h3>
  <p>Tự động quét, phân tích và tổ chức hàng trăm dự án code trên máy tính của bạn</p>
</div>

## ✨ Tính năng chính

### 🔍 Quét & Phân tích thông minh
- 🗂️ **Quản lý thư mục**: Thêm nhiều thư mục để quét tự động, hỗ trợ màu sắc phân loại
- 📊 **Phát hiện thông minh**: Tự động nhận diện loại project (Node.js, Python, Java, C#, Go, Rust...)
- 🤖 **AI Analyzer**: Sử dụng Local LLM (Qwen2.5-Coder) để phân tích README và tạo mô tả chi tiết
- 📝 **Thống kê đầy đủ**: File count, ngôn ngữ lập trình, tech stack, dependencies

### ⭐ Quản lý & Tổ chức
- ⭐ **Yêu thích**: Đánh dấu và lọc projects quan trọng
- 🏷️ **Custom Tags**: Thêm tags tùy chỉnh để phân loại linh hoạt
- 📌 **Ghi chú**: Thêm notes riêng cho từng project
- 🗂️ **Category tự động**: AI tự động phân loại (Web App, Mobile, CLI Tool, Library...)

### 🔎 Tìm kiếm & Lọc mạnh mẽ
- 🔍 **Full-text search**: Tìm theo tên, mô tả, tags, tech stack
- 📁 **Lọc theo folder**: Xem projects theo từng thư mục đã scan
- ⭐ **Lọc yêu thích**: Nhanh chóng truy cập projects quan trọng
- 🎯 **Multi-filter**: Kết hợp nhiều điều kiện tìm kiếm

### 🛠️ Tích hợp công cụ
- 💻 **VS Code Integration**: Mở project trong VS Code chỉ với 1 click
- 🌿 **Git Integration**: Hiển thị branch hiện tại và uncommitted changes
- 📂 **File Explorer**: Mở thư mục project trong File Explorer
- ⚡ **Quick Actions**: Terminal, analyze, edit nhanh chóng

### 💾 Dữ liệu & Bảo mật
- 🗄️ **SQLite Database**: Lưu trữ cục bộ, không cần cloud
- 💾 **Backup/Restore**: Sao lưu và khôi phục database dễ dàng
- 🔄 **Auto-refresh**: Cập nhật git status tự động khi analyze
- 🚀 **Performance**: Xử lý nhanh hàng ngàn projects

## 😰 Nỗi khổ của lập trình viên

### Bạn có bao giờ gặp những tình huống này?

> *"Ủa, tháng trước mình code cái project login bằng OAuth ở đâu nhỉ? Giờ muốn copy code qua project mới mà không nhớ nó nằm ở folder nào..."*

> *"Client yêu cầu sửa lại website đã làm 6 tháng trước. Mở lại project thì... wtf, code này làm cái gì vậy? Tech stack gì đây? Dependencies nào đã cài?"*

> *"Có đến 200+ projects trong máy trải rộng từ D:\Code, D:\Projects, C:\workspace, Desktop\temp... Tìm cái project React cũ dùng Redux toolkit ở đâu bây giờ?"*

> *"Làm freelance 3 năm, code hàng trăm projects. Giờ muốn tìm lại cái project chat realtime bằng Socket.io để tham khảo mà chả biết bắt đầu từ đâu..."*

> *"Mỗi lần format máy hoặc chuyển máy mới là đau đầu. Phải nhớ lại từng project quan trọng ở folder nào để backup. Quên mất vài cái là tiêu luôn..."*

### ✅ Giải pháp

**Project Manager** sinh ra để giải quyết đúng những vấn đề này:

- 🔍 **Tìm kiếm nhanh**: Gõ "OAuth login" → Lập tức tìm ra 3 projects liên quan với đầy đủ thông tin tech stack
- 🧠 **AI nhớ hộ bạn**: Mô tả chi tiết của AI giúp nhớ lại context project sau 6 tháng, 1 năm hay thậm chí 3 năm
- 🗂️ **Quản lý tập trung**: Dù projects nằm rải rác ở 10 folders khác nhau, giờ đều có trong 1 catalog duy nhất
- 🏷️ **Tag & Filter**: "socket.io + realtime" → Tìm ra đúng project cần trong 2 giây
- ⭐ **Đánh dấu quan trọng**: Projects hay dùng lại (auth, payment, UI components...) đánh sao để truy cập nhanh
- 💾 **Backup toàn bộ**: Một file database nhỏ chứa metadata của cả trăm projects. Chuyển máy chỉ cần restore 1 file là có lại tất cả

## 🎯 Lợi ích

### Cho Developers
- ⏱️ **Tiết kiệm thời gian**: Không còn lục lọi folder để tìm project cũ - từ 30 phút xuống còn 30 giây
- 🧠 **Nhớ lại nhanh**: AI mô tả rõ ràng giúp nhớ lại context project sau nhiều tháng, thậm chí nhiều năm
- 🎨 **Tổ chức tốt hơn**: Phân loại và tag giúp quản lý hàng trăm project một cách khoa học thay vì để lung tung
- 🔄 **Sync môi trường**: Dễ dàng backup và restore khi chuyển máy - không còn lo quên projects quan trọng
- 🔍 **Code reuse**: Tìm lại solutions và patterns đã implement để tái sử dụng ngay lập tức

### Cho Teams
- 📚 **Knowledge base**: Tạo catalog đầy đủ các projects/modules của team, ai cũng biết có gì
- 🤝 **Onboarding**: Người mới dễ dàng tìm hiểu các projects có sẵn mà không cần hỏi đi hỏi lại
- 🎓 **Learning**: Tìm kiếm projects tham khảo theo tech stack để học hỏi từ code cũ
- 🔄 **Handover**: Chuyển giao project giữa các members dễ dàng hơn với mô tả và context đầy đủ

### Cho Freelancers
- 💼 **Portfolio management**: Quản lý tất cả projects đã làm qua các năm một cách có hệ thống
- 🔍 **Quick reference**: Tìm lại code cũ để tái sử dụng - tiết kiệm hàng giờ code lại từ đầu
- 📊 **Statistics**: Thống kê tech stack và kinh nghiệm để update CV và pitch clients
- 💡 **Idea bank**: Lưu trữ và tổ chức các ý tưởng, experiments, side projects

## 📸 Screenshots

> TODO: Thêm screenshots của ứng dụng

## Cài đặt

```bash
# Cài đặt dependencies
npm install

# Development mode
npm run dev

# Build
npm run build

# Package app
npm run package
```

## Cấu hình

### LLM API Local (LM Studio)

Ứng dụng sử dụng local LLM API tại `http://127.0.0.1:1234/v1/chat/completions` với model `qwen2.5-coder-7b-instruct`.

**Yêu cầu**: Đảm bảo LM Studio hoặc server LLM tương tự đang chạy tại port 1234.

Nếu server LLM không khả dụng, app vẫn hoạt động với phân tích cơ bản.

## Cấu trúc Project

```
project-manager/
├── src/
│   ├── main/              # Electron main process
│   │   ├── main.ts        # Entry point
│   │   ├── preload.ts     # Preload script
│   │   ├── ipc.ts         # IPC handlers
│   │   ├── database.ts    # SQLite database
│   │   ├── scanner.ts     # Project scanner
│   │   └── llm.ts         # LLM analyzer
│   └── renderer/          # React frontend
│       ├── App.tsx        # Main app component
│       ├── components/    # UI components
│       └── styles.css     # Styling
├── dist/                  # Build output
├── package.json
└── tsconfig.json
```

## Cách sử dụng

1. **Thêm thư mục scan**: Click "Add Folder" để chọn thư mục chứa các projects
2. **Quét projects**: Click "Scan" để quét tất cả projects trong thư mục
3. **Phân tích project**: Click "Analyze" trên từng project để LLM phân tích và gán nhãn
4. **Tìm kiếm**: Sử dụng search bar để tìm projects theo keywords

## Công nghệ sử dụng

- **Electron**: Desktop app framework
- **React**: UI library
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool
- **sql.js**: SQLite database in WebAssembly
- **Local LLM**: Qwen2.5-Coder via LM Studio
- **Lucide React**: Icon library

## License

MIT
