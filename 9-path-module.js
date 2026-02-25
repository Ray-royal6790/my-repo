const path = require('path');

//console.log(path.sep)

const pathFile = path.join('/content', 'subfolder', 'text.txt')

//console.log(pathFile);

const pathBase = path.basename(pathFile);
//console.log(pathBase);

const absolute = path.resolve(__dirname, 'content', 'subfolder', 'text.txt')
console.log(absolute);