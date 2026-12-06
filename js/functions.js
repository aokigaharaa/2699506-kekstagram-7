window.isStringWithinLength = (string, maxLength) => string.length <= maxLength;

window.isPalindrome = (string) => {
  const normalizedString = string.toLowerCase().replace(/\s/g, '');
  const reversedString = normalizedString.split('').reverse().join('');

  return normalizedString === reversedString;
};

const timeToMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);

  return hours * 60 + minutes;
};

window.isMeetingWithinWorkingHours = (workingDayStart, workingDayEnd, meetingStart, meetingDuration) => {
  const start = timeToMinutes(workingDayStart);
  const end = timeToMinutes(workingDayEnd);
  const meeting = timeToMinutes(meetingStart);

  return meeting >= start && meeting + meetingDuration <= end;
};
