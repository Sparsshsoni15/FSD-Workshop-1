// import fs from 'fs'

//fs.stat method is used to get the status of a file. It takes two arguments: the path of the file and a callback function that handles any errors that may occur during the operation. The callback function receives two arguments: an error object (if any) and a stats object that contains information about the file.

// fs.stat("user.txt", (err, stats) => {
//     if(err){
//         console.log(err);
//         return
//     }
//     console.log(stats);
// })

import fs from 'fs';

// fs.symlink method is used to create a symbolic link. It takes three arguments: the target file/directory, the path of the symbolic link to be created, and a callback function that handles any errors that may occur during the creation of the symbolic link.

// fs.symlink("notes.txt", "link.txt", (err) => {
//   if (err) {
//     console.log(err);
//     return;
//   }
//   console.log("Symbolic link created");
// });

//fs.lstat method is used to get the status of a symbolic link. It takes two arguments: the path of the symbolic link and a callback function that handles any errors that may occur during the operation. The callback function receives two arguments: an error object (if any) and a stats object that contains information about the symbolic link.

fs.lstat("link.txt",(err,stats) => {
    if(err){
        console.log(err);
        return;
    }
    console.log(stats);
})

// fs.rename method is used to rename a file or directory. It takes three arguments: the current name of the file/directory, the new name, and a callback function that handles any errors that may occur during the renaming process.

fs.rename('renamed_notes.txt', 'notes.txt', (err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log('File renamed successfully');
})

// fs.truncate method is used to truncate a file to a specified length. It takes three arguments: the path of the file, the length to truncate to, and a callback function that handles any errors that may occur during the truncation process.

fs.truncate('notes.txt', 10 , (err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log('File truncated successfully');
})

//fs.unlink method is used to delete a file. It takes two arguments: the path of the file to be deleted and a callback function that handles any errors that may occur during the deletion process.

fs.unlink('notes.txt', (err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log('File deleted successfully');
})