# Security Policy

## Supported Versions

Currently supported versions:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

We take security seriously. If you discover a security vulnerability, please follow these steps:

### 1. **DO NOT** create a public GitHub issue

Security vulnerabilities should not be publicly disclosed until a fix is available.

### 2. Report privately

Send details to: **security@tuanticker.com** hoặc tạo private security advisory trên GitHub

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Any suggested fixes (if you have them)

### 3. Response time

- We will acknowledge receipt within **48 hours**
- We will provide a detailed response within **7 days**
- We will work on a fix and release it as soon as possible

### 4. Disclosure

After a fix is released:
- We will credit you in the CHANGELOG (unless you prefer to remain anonymous)
- We will publicly disclose the vulnerability details

## Security Best Practices

When using Project Manager:

### Data Privacy
- ✅ All data stored locally in SQLite database
- ✅ No data sent to cloud services
- ✅ LLM analysis uses local API (LM Studio)
- ⚠️ Database file stored in user AppData folder

### LLM Security
- ✅ Uses local LLM server (no external API calls)
- ⚠️ Ensure LM Studio only binds to localhost (127.0.0.1)
- ⚠️ Never expose LLM server port to public network

### File System Access
- ✅ Only reads files in user-specified scan folders
- ✅ Does not execute any code from scanned projects
- ✅ Only reads package.json and README files
- ⚠️ Be cautious when scanning untrusted folders

### Git Integration
- ✅ Only runs `git status` command (read-only)
- ✅ Does not modify any git files
- ⚠️ Ensure git is from trusted source

### VS Code Integration
- ✅ Uses standard `code` command
- ⚠️ Verify VS Code installation is legitimate

## Known Security Considerations

### 1. Local LLM Server
The app connects to `http://127.0.0.1:1234` by default. Ensure:
- LM Studio is running only on localhost
- No firewall rules expose port 1234 to network
- LM Studio is from official source

### 2. Database File
Located at `%APPDATA%/project-manager/projects.db`:
- Contains project metadata and paths
- No passwords or sensitive credentials stored
- Backup securely if contains private project info

### 3. Scanned Projects
The app reads:
- package.json
- README.md (first 3000 chars)
- .git/HEAD (for branch name)
- Git status output

It does NOT:
- Execute any code
- Modify any files
- Access credentials or secrets
- Send data to external servers

### 4. Dependencies
Regularly updated dependencies:
- Electron: Security updates from upstream
- React, TypeScript: Regular updates
- sql.js: WebAssembly SQLite (no native bindings)

## Security Updates

Subscribe to releases on GitHub to get notified about security updates.

## Contact

Security concerns: **security@tuanticker.com**  
General issues: [GitHub Issues](https://github.com/tuanticker/project-manager/issues)
