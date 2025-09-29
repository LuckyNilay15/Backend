const fs = require('fs');
const originalFile = './product.json';
const backupFile = './backup_product.json';

function createBackupReadOnlySync() {
  const data = fs.readFileSync(originalFile, 'utf8');
  fs.writeFileSync(backupFile, data);
  fs.chmodSync(backupFile, 0o444); // read-only for all
  console.log('Backup created and set to read-only');
}

function readBackupSync(userId) {
  try {
    const content = fs.readFileSync(backupFile, 'utf8');
    console.log(`User ${userId} read backup (sync):`, content);
  } catch (err) {
    console.error(`User ${userId} failed to read backup (sync):`, err);
  }
}

function readBackupAsync(userId, callback) {
  fs.readFile(backupFile, 'utf8', (err, content) => {
    if (err) {
      console.error(`User ${userId} failed to read backup (async):`, err);
    } else {
      console.log(`User ${userId} read backup (async):`, content);
    }
    if (callback) callback();
  });
}

function deleteBackup() {
  if (fs.existsSync(backupFile)) {
    fs.unlinkSync(backupFile);
    console.log('Backup file deleted.');
  } else {
    console.log('Backup file does not exist.');
  }
}

module.exports = {
  createBackupReadOnlySync,
  readBackupSync,
  readBackupAsync,
  deleteBackup
};
