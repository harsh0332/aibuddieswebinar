import { WORKSHOP_CONFIG } from "@/config/workshop";

// Calculate the next upcoming Sunday dynamically to keep it evergreen
export const getWorkshopSundayDate = (referenceDate = new Date()): string => {
  const resultDate = new Date(referenceDate);
  const dayOfWeek = resultDate.getDay(); // 0 is Sunday
  
  // Calculate days until next Sunday
  // If today is Sunday, we move to next Sunday (7 days) to avoid showing past/active batch
  const daysToAdd = dayOfWeek === 0 ? 7 : (7 - dayOfWeek);
  resultDate.setDate(resultDate.getDate() + daysToAdd);
  
  const formatter = new Intl.DateTimeFormat("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });
  
  return formatter.format(resultDate); // e.g. "Sunday, 19 Jul"
};

// Calculate time remaining until 11:59:59 PM tonight (IST)
// If the user's browser is in another timezone, we still convert to IST target or fall back safely.
export const getSecondsUntilMidnightIST = (): number => {
  const now = new Date();
  
  // Convert now to IST (UTC + 5.5 hours)
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const istTime = new Date(utc + 3600000 * 5.5);
  
  const midnightIST = new Date(istTime);
  midnightIST.setHours(23, 59, 59, 999);
  
  let diffMs = midnightIST.getTime() - istTime.getTime();
  
  // If somehow past midnight (edge case), reset to next day's midnight
  if (diffMs < 0) {
    diffMs = 24 * 60 * 60 * 1000 + diffMs;
  }
  
  return Math.max(0, Math.floor(diffMs / 1000));
};

// Format remaining seconds into HH:MM:SS
export const formatTimeRemaining = (totalSeconds: number): { hours: string; minutes: string; seconds: string } => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  
  return {
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
};

// Seat stats calculator
export const getSeatStats = () => {
  const total = WORKSHOP_CONFIG.seats;
  const filled = WORKSHOP_CONFIG.seatsFilled;
  const percentage = Math.round((filled / total) * 100);
  return {
    total,
    filled,
    percentage,
    remaining: total - filled,
  };
};
