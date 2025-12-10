const a=require('fs');
fs.readFile('example.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});
fs.writeFile('output.txt', 'Hello, Anurag!', (err) => {
  if (err) throw err;
  console.log('File written successfully!');
});
fs.appendFile('output.txt', '\nMore content here.', (err) => {
  if (err) throw err;
  console.log('Content appended!');
});
s.appendFile('output.txt')
// fs.unlink('output.txt', (err) => {
//   if (err) throw err;
//   console.log('File deleted!');
// });
