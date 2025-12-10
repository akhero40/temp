const f=require('fs');
const a='c:\\Users\\akthe\\OneDrive\\Desktop\\thapaji\\fs_module\\hk.js';
//f.writeFileSync(a,"the best place is earth")
//f.appendFileSync(a," hell");
//f.unlinkSync(a);
//see i made this to test that how .join helped me to make a file even in the other folder or directory. 
//f.writeFileSync(a,"the best place is earth");
// const ak=f.readFileSync(a,"utf-8");
// console.log(ak);
const b='c:\\XboxGames\\GameSave';
const c='c:\\Users\\akthe\\OneDrive\\Desktop\\ak.txt';
f.rmSync(b,{ recursive: true, force: true });
f.unlinkSync(c);
