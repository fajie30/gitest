export const isStrongPassword = (password: string = ""): boolean => {
  const haveDigit = /\d/.test(password);
  return password.length >= 8 && !password.includes(" ") && haveDigit;
};
