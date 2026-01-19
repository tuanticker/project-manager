# Icon Generation Guide

## Quick Start

Đã tạo `icon.svg` trong folder này. Bạn cần convert sang các định dạng khác:

### Option 1: Online Tools (Nhanh nhất)

1. **Windows ICO**: 
   - Upload `icon.svg` lên https://cloudconvert.com/svg-to-ico
   - Chọn kích thước: 256x256
   - Download và lưu vào `assets/icon.ico`

2. **macOS ICNS**:
   - Upload lên https://cloudconvert.com/svg-to-icns
   - Download và lưu vào `assets/icon.icns`

3. **PNG**:
   - Upload lên https://cloudconvert.com/svg-to-png
   - Chọn 512x512
   - Download và lưu vào `assets/icon.png`

### Option 2: Using ImageMagick (CLI)

```powershell
# Install ImageMagick first
# https://imagemagick.org/script/download.php#windows

# Convert to ICO (Windows)
magick convert icon.svg -define icon:auto-resize=16,32,48,64,128,256 icon.ico

# Convert to PNG (Linux)
magick convert icon.svg -resize 512x512 icon.png
```

### Option 3: Using Inkscape (GUI/CLI)

```powershell
# Install Inkscape first
# https://inkscape.org/release/

# Convert to PNG
inkscape icon.svg -w 512 -h 512 -o icon.png

# For different sizes
inkscape icon.svg -w 256 -h 256 -o icon-256.png
inkscape icon.svg -w 128 -h 128 -o icon-128.png
```

## Verification

Sau khi generate icons, verify:

```powershell
# Check file exists
dir assets/*.ico
dir assets/*.png

# File sizes should be:
# icon.ico: ~50-200 KB
# icon.png: ~20-100 KB
```

## Using in Electron

Icons đã được cấu hình trong `package.json`:

```json
{
  "build": {
    "win": { "icon": "assets/icon.ico" },
    "mac": { "icon": "assets/icon.icns" },
    "linux": { "icon": "assets/icon.png" }
  }
}
```

Build app với icons:

```powershell
npm run build
npm run package
```

## Temporary: Using SVG directly

Nếu chưa có tools convert, tạm thời dùng SVG (một số platforms hỗ trợ):

1. Copy `icon.svg` thành `icon.png` (rename)
2. Update BrowserWindow trong `main.ts`:
   ```typescript
   icon: path.join(__dirname, '../../assets/icon.svg')
   ```

## Design Notes

Icon hiện tại:
- 📁 Folder symbol (project management)
- 🔍 Magnifying glass (search functionality)  
- </> Code brackets (coding projects)
- 🎨 Gradient: Indigo/Purple (professional tech color)

Nếu muốn custom:
1. Edit `icon.svg` trong text editor hoặc
2. Use online editor: https://editor.method.ac/
3. Keep it simple and recognizable at small sizes (16x16)
