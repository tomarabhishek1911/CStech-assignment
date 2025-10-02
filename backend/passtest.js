const isMatch = await bcrypt.compare("password123", "$2b$10$ZcxVm9Xip34qL.cAD1jb5OPyp/8QFct6J2jV0FfGxZDzNNaFxQ3LG");
console.log(isMatch);