export function formatDurationSince(startDate: string, now: Date): string {
  const start = new Date(startDate).getTime();
  const end = now.getTime();
  let delta = Math.max(0, end - start);

  const second = 1000;
  const minute = second * 60;
  const hour = minute * 60;
  const day = hour * 24;

  const days = Math.floor(delta / day);
  delta -= days * day;
  const hours = Math.floor(delta / hour);
  delta -= hours * hour;
  const minutes = Math.floor(delta / minute);
  delta -= minutes * minute;
  const seconds = Math.floor(delta / second);

  const months = Math.floor(days / 30);
  const remDays = days % 30;

  if (months >= 12) {
    const years = Math.floor(months / 12);
    const remMonths = months % 12;
    return `${years}y ${remMonths}mo ${remDays}d · ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
  }

  return `${months}mo ${remDays}d · ${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
}

function pad(n: number): string {
  return n.toString().padStart(2, "0");
}