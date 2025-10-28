# Local PC Deployment Guide
## Car Showroom Management System

This guide will help you deploy and run the Car Showroom Management System on your local PC.

---

## 📋 System Requirements

### Required Software:
1. **Node.js** (version 20 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version` and `npm --version`

2. **PostgreSQL** (version 14 or higher)
   - Download from: https://www.postgresql.org/download/
   - Windows: https://www.postgresql.org/download/windows/
   - Mac: https://postgresapp.com/
   - Linux: `sudo apt install postgresql postgresql-contrib`

3. **Git** (for cloning the repository)
   - Download from: https://git-scm.com/downloads

### System Specifications:
- **RAM**: Minimum 4GB (8GB recommended)
- **Storage**: At least 500MB free space
- **OS**: Windows 10/11, macOS, or Linux

---

## 🚀 Installation Steps

### Step 1: Install Node.js
1. Download Node.js from https://nodejs.org/ (LTS version recommended)
2. Run the installer and follow the prompts
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Step 2: Install PostgreSQL
1. Download PostgreSQL from https://www.postgresql.org/download/
2. During installation:
   - Remember the password you set for the `postgres` user
   - Note the port number (default: 5432)
3. Verify installation:
   ```bash
   psql --version
   ```

### Step 3: Create Database
1. Open PostgreSQL command line or pgAdmin
2. Create a new database:
   ```sql
   CREATE DATABASE showroom_db;
   ```

### Step 4: Download/Clone the Application
1. If from Git repository:
   ```bash
   git clone <repository-url>
   cd <project-folder>
   ```
2. If from Replit, download all files to a local folder

### Step 5: Install Dependencies
```bash
npm install
```

### Step 6: Configure Environment Variables
1. Create a file named `.env` in the root directory
2. Add the following configuration:
   ```env
   # Database Configuration
   DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/showroom_db
   
   # Session Secret (change this to a random string)
   SESSION_SECRET=your-secret-key-change-this-in-production
   
   # Port Configuration
   PORT=5000
   ```
   
   **Replace**:
   - `YOUR_PASSWORD` with your PostgreSQL password
   - `showroom_db` with your database name (if different)
   - `your-secret-key-change-this-in-production` with a random secure string

### Step 7: Set Up Database Schema
Run the following command to create all necessary tables:
```bash
npm run db:push
```

### Step 8: Seed Initial Data (Optional)
To create an admin user with default credentials:
```bash
npm run db:seed
```
This creates:
- Username: `admin`
- Password: `admin`

**⚠️ Important**: Change the admin password after first login!

### Step 9: Build the Application
```bash
npm run build
```

### Step 10: Start the Application

**For Development** (with hot reload):
```bash
npm run dev
```

**For Production**:
```bash
npm start
```

### Step 11: Access the Application
Open your web browser and navigate to:
```
http://localhost:5000
```

---

## 💾 Database Backup & Restore

### Backup the Database

#### Method 1: Using Replit (Export from Replit)
If you want to export your current Replit database:

1. In your Replit workspace, open the Shell
2. Run this command to create a backup:
   ```bash
   pg_dump $DATABASE_URL > backup.sql
   ```
3. Download the `backup.sql` file from your Replit workspace

#### Method 2: From Local PostgreSQL
```bash
# Full database backup (recommended)
pg_dump -U postgres -F c -b -v -f backup.dump showroom_db

# Or as SQL file
pg_dump -U postgres showroom_db > backup.sql

# With compression
pg_dump -U postgres showroom_db | gzip > backup.sql.gz
```

**Explanation of options:**
- `-U postgres` - PostgreSQL username
- `-F c` - Custom format (compressed, recommended)
- `-b` - Include large objects
- `-v` - Verbose output
- `-f backup.dump` - Output file name

### Restore the Database

#### Method 1: From Custom Format (.dump)
```bash
# Drop existing database (if needed)
dropdb -U postgres showroom_db

# Create fresh database
createdb -U postgres showroom_db

# Restore from backup
pg_restore -U postgres -d showroom_db -v backup.dump
```

#### Method 2: From SQL File
```bash
# Drop existing database (if needed)
dropdb -U postgres showroom_db

# Create fresh database
createdb -U postgres showroom_db

# Restore from SQL file
psql -U postgres -d showroom_db < backup.sql

# Or from compressed file
gunzip -c backup.sql.gz | psql -U postgres -d showroom_db
```

### Automated Backup Script

#### Windows (backup.bat)
```batch
@echo off
set BACKUP_DIR=C:\backups\showroom
set DATE=%date:~-4,4%%date:~-10,2%%date:~-7,2%
set TIME=%time:~0,2%%time:~3,2%

mkdir %BACKUP_DIR% 2>nul
pg_dump -U postgres -F c -b showroom_db > %BACKUP_DIR%\backup_%DATE%_%TIME%.dump
echo Backup completed: backup_%DATE%_%TIME%.dump
```

#### Linux/Mac (backup.sh)
```bash
#!/bin/bash
BACKUP_DIR="/backups/showroom"
DATE=$(date +%Y%m%d_%H%M%S)

mkdir -p $BACKUP_DIR
pg_dump -U postgres -F c -b showroom_db > $BACKUP_DIR/backup_$DATE.dump
echo "Backup completed: backup_$DATE.dump"
```

Make it executable:
```bash
chmod +x backup.sh
```

### Schedule Automatic Backups

#### Windows Task Scheduler
1. Open Task Scheduler
2. Create Basic Task
3. Set trigger (e.g., Daily at 2 AM)
4. Action: Start a program → Select your `backup.bat` file

#### Linux/Mac Cron Job
```bash
# Edit crontab
crontab -e

# Add this line for daily backup at 2 AM
0 2 * * * /path/to/backup.sh
```

---

## 🔧 Troubleshooting

### Port Already in Use
If port 5000 is already in use, change it in `.env`:
```env
PORT=3000
```

### Database Connection Error
1. Verify PostgreSQL is running:
   - Windows: Check Services
   - Mac/Linux: `sudo service postgresql status`
2. Check your DATABASE_URL in `.env`
3. Verify PostgreSQL credentials

### Permission Denied on PostgreSQL
On Linux, you might need to run:
```bash
sudo -u postgres psql
```

### Missing Dependencies
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
```

---

## 📱 Accessing from Other Devices on Same Network

To access the app from other devices on your local network:

1. Find your PC's local IP address:
   - Windows: `ipconfig` (look for IPv4 Address)
   - Mac/Linux: `ifconfig` or `ip addr`
   
2. Update `vite.config.ts` (already configured):
   ```typescript
   server: {
     host: "0.0.0.0",  // Already set
     port: 5000,
   }
   ```

3. Update `server/index.ts` (already configured):
   ```typescript
   server.listen({
     port,
     host: "0.0.0.0",  // Already set
   });
   ```

4. Access from other devices:
   ```
   http://YOUR_LOCAL_IP:5000
   ```
   Example: `http://192.168.1.100:5000`

5. **Configure Firewall**:
   - Windows: Allow port 5000 in Windows Firewall
   - Mac: System Preferences → Security & Privacy → Firewall Options
   - Linux: `sudo ufw allow 5000`

---

## 🔐 Security Recommendations

### For Production Use:
1. **Change default admin password** immediately
2. **Use strong SESSION_SECRET** in `.env`
3. **Enable HTTPS** using reverse proxy (nginx/Apache)
4. **Regular backups** (automated daily)
5. **Keep dependencies updated**: `npm audit fix`
6. **Restrict database access** to localhost only
7. **Use environment-specific .env files**

### Secure .env Example:
```env
DATABASE_URL=postgresql://showroom_user:STRONG_PASSWORD@localhost:5432/showroom_db
SESSION_SECRET=generate-a-long-random-string-here-min-32-chars
NODE_ENV=production
PORT=5000
```

---

## 📞 Support

If you encounter issues:
1. Check the logs in console
2. Verify all dependencies are installed
3. Ensure PostgreSQL service is running
4. Check database connection string
5. Verify Node.js version (should be 20+)

---

## 🎯 Quick Reference Commands

```bash
# Start development server
npm run dev

# Start production server
npm start

# Build for production
npm run build

# Database migration
npm run db:push

# Seed database
npm run db:seed

# Type checking
npm run check

# Backup database
pg_dump -U postgres -F c showroom_db > backup.dump

# Restore database
pg_restore -U postgres -d showroom_db backup.dump
```

---

**Good luck with your deployment! 🚀**
