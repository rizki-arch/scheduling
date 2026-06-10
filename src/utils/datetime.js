function postedAt(date) {
  const now = new Date();
  const posted = new Date(date);
  const diff = now - posted;
  const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(diff / (1000 * 60 * 60));
  const diffMinutes = Math.floor(diff / (1000 * 60));
  const diffSeconds = Math.floor(diff / 1000);

  if (diffDays > 0) {
    return `${diffDays} days ago`;
  } if (diffHours > 0) {
    return `${diffHours} hours ago`;
  } if (diffMinutes > 0) {
    return `${diffMinutes} minutes ago`;
  } if (diffSeconds > 0) {
    return `${diffSeconds} seconds ago`;
  }
  return 'just now';
}

function convertTZ (date) {
  const tzString = 'Asia/Jakarta'
  return new Date((typeof date === 'string' ? new Date(date) : date)
  .toLocaleString('en-US', {timeZone: tzString})).toString().slice(4, 15)
}

function convertDate (date) {
  return new Date(typeof date === 'string' ? new Date(date) : date)
  .toString().slice(4, 15)
}

function monthYear (date) {
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const formattedDate = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;
  return formattedDate
}

function dateMonth (date) {
  if (!date) return "-";
  const tzString = 'Asia/Jakarta'
  const d = new Date(date);

  return new Intl.DateTimeFormat("id-ID", {
    timeZone: tzString,
    month: "short",
    day: "2-digit",
  }).format(d);
}

// Format ke string dengan timezone Asia/Jakarta (GMT+7)
function localString (date) {
  const local = date.toLocaleString('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    fractionalSecondDigits: 3,
    hour12: false
  }).replace(',', ' ');
  return local
}

export {
  convertTZ,
  convertDate,
  postedAt,
  monthYear,
  dateMonth,
  localString
};