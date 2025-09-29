const readline = require('readline');  //This is for reading from the keyboard just like cin
const productData = require('./productData'); // we created a file productData.js file where we wrote logic for manipulating product data what function we require is write
const productBackup = require('./productBackup');

const rl = readline.createInterface({
  input: process.stdin, //this refer to standard input stream
  output: process.stdout
});
//flow write product->create backup-> readbackup sync and async then delete
rl.question('Enter product name: ', (name) => { //here the readline is asking question using .question 
  rl.question('Enter city: ', (city) => { //
    productData.writeProduct(name, city);
    console.log('Product data written to file.');

    productBackup.createBackupReadOnlySync();

    // Read backup synchronously for 3 users
    for (let i = 1; i <= 3; i++) {
      productBackup.readBackupSync(i);
    }

    // Read backup asynchronously for 3 users with tracking
    let completedReads = 0;
    const totalUsers = 3;

    for (let i = 1; i <= totalUsers; i++) {
      productBackup.readBackupAsync(i, () => {
        completedReads++;
        if (completedReads === totalUsers) {
          // After all async reads, ask for confirmation to delete backup
          rl.question('Delete backup file? (yes/no): ', (answer) => {
            if (answer.trim().toLowerCase() === 'yes' || answer.trim().toLowerCase() === 'y') {
              productBackup.deleteBackup();
            } else {
              console.log('Backup file not deleted.');
            }
            rl.close();
          });
        }
      });
    }
  });
});
