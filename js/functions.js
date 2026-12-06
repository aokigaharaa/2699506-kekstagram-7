export const isStringWithinLength = (string, maxLength) => string.length <= maxLength;

export const isPalindrome = (string) => {
  const normalizedString = string.toLowerCase().replace(/\s/g, '');
  const reversedString = normalizedString.split('').reverse().join('');

  return normalizedString === reversedString;
};
