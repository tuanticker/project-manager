# Contributing to Project Manager

Cảm ơn bạn đã quan tâm đến việc đóng góp cho Project Manager! 🎉

## Cách đóng góp

### Báo cáo lỗi (Bug Reports)

Nếu bạn tìm thấy lỗi, vui lòng tạo issue với thông tin:
- Mô tả lỗi rõ ràng
- Các bước để tái hiện lỗi
- Kết quả mong đợi và kết quả thực tế
- Screenshots (nếu có)
- Thông tin môi trường (OS, Node version, v.v.)

### Đề xuất tính năng (Feature Requests)

Có ý tưởng tính năng mới? Tạo issue với:
- Mô tả tính năng chi tiết
- Lý do tại sao tính năng này hữu ích
- Ví dụ sử dụng (nếu có)

### Pull Requests

1. **Fork** repository này
2. **Tạo branch** cho tính năng/fix của bạn:
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit** các thay đổi:
   ```bash
   git commit -m "Add: amazing feature"
   ```
4. **Push** lên branch:
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Mở Pull Request** với mô tả rõ ràng

### Quy tắc Coding

- Sử dụng TypeScript với type safety
- Follow ESLint rules (chạy `npm run lint`)
- Format code với Prettier (nếu có)
- Viết code rõ ràng và dễ đọc
- Thêm comments cho logic phức tạp
- Test kỹ trước khi submit PR

### Development Setup

```bash
# Clone repo
git clone https://github.com/tuanticker/project-manager.git
cd project-manager

# Install dependencies
npm install

# Run in development mode
npm run dev

# Build
npm run build
```

### Testing

Trước khi submit PR:
- ✅ Test app ở development mode (`npm run dev`)
- ✅ Test build thành công (`npm run build`)
- ✅ Test các tính năng chính hoạt động đúng
- ✅ Kiểm tra không có TypeScript errors
- ✅ Test trên Windows (nếu có thể)

### Commit Messages

Sử dụng conventional commits:
- `Add: new feature` - Thêm tính năng mới
- `Fix: bug description` - Sửa lỗi
- `Update: component/file` - Cập nhật code
- `Refactor: description` - Refactor code
- `Docs: update readme` - Cập nhật documentation
- `Style: formatting` - Thay đổi styling/formatting

## Code of Conduct

- Tôn trọng mọi người
- Giữ thái độ tích cực và xây dựng
- Chấp nhận phản hồi một cách chuyên nghiệp
- Tập trung vào việc tốt nhất cho cộng đồng

## Câu hỏi?

Nếu có bất kỳ câu hỏi nào, tạo issue hoặc liên hệ qua email.

Cảm ơn bạn đã đóng góp! 💙
