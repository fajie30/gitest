export const shout = (text: string = "") => {
  const upperText = text.toUpperCase();
  return text.endsWith("!") ? upperText : upperText + "!";
};
