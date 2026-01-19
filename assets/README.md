# Project Manager - Assets

## Icons

### icon.svg
Icon nguồn ở định dạng SVG vector. Có thể scale lên bất kỳ kích thước nào.

### Tạo icon cho các platform:

#### Windows (.ico)
Cần tạo file `.ico` với nhiều kích thước:
- 16x16, 32x32, 48x48, 64x64, 128x128, 256x256

**Công cụ đề xuất:**
- [CloudConvert](https://cloudconvert.com/svg-to-ico) - Online converter
- [ImageMagick](https://imagemagick.org/) - CLI tool
  ```bash
  magick convert icon.svg -define icon:auto-resize=16,32,48,64,128,256 icon.ico
  ```

#### macOS (.icns)
Cần tạo file `.icns` cho macOS:
- 16x16@1x, 16x16@2x
- 32x32@1x, 32x32@2x
- 128x128@1x, 128x128@2x
- 256x256@1x, 256x256@2x
- 512x512@1x, 512x512@2x

**Công cụ đề xuất:**
- [Image2Icon](http://www.img2icnsapp.com/) - macOS app
- [iconutil](https://developer.apple.com/library/archive/documentation/GraphicsAnimation/Conceptual/HighResolutionOSX/Optimizing/Optimizing.html) - macOS built-in CLI

#### Linux (.png)
Export SVG sang PNG ở các kích thước:
- 512x512 (primary)
- 256x256
- 128x128
- 64x64

**Công cụ đề xuất:**
- [Inkscape](https://inkscape.org/)
  ```bash
  inkscape icon.svg -w 512 -h 512 -o icon.png
  ```
- [GIMP](https://www.gimp.org/)

## Cách sử dụng icons trong Electron

Cập nhật `package.json`:

```json
{
  "build": {
    "appId": "com.yourcompany.projectmanager",
    "productName": "Project Manager",
    "win": {
      "icon": "assets/icon.ico",
      "target": ["nsis"]
    },
    "mac": {
      "icon": "assets/icon.icns",
      "category": "public.app-category.developer-tools"
    },
    "linux": {
      "icon": "assets/icon.png",
      "target": ["AppImage", "deb"],
      "category": "Development"
    }
  }
}
```

## Screenshots

Thêm screenshots của ứng dụng vào folder này để hiển thị trong README:
- `screenshot-main.png` - Giao diện chính
- `screenshot-search.png` - Tính năng tìm kiếm
- `screenshot-analyze.png` - Phân tích AI
- `screenshot-favorites.png` - Quản lý favorites

## Logo variations

Nếu cần, tạo các biến thể của logo:
- `icon-light.svg` - Cho dark mode
- `icon-dark.svg` - Cho light mode
- `icon-mono.svg` - Đơn sắc cho các mục đích đặc biệt
