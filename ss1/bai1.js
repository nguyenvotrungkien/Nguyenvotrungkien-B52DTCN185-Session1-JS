let libaryname = prompt(`The name of the libary`);
libaryname = libaryname.replaceAll(" ","_");
libaryname = libaryname.toUpperCase();

console.log("Welcome to the libary name: " + libaryname);