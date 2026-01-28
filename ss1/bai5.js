let Bookname = prompt(`Book name: `);
let Releasedate = Number(prompt(`Release date: `));

console.log("Book name: " + Bookname);
console.log("Release date: " + Releasedate);
console.log(`Book age: ${2026 - Releasedate}`);