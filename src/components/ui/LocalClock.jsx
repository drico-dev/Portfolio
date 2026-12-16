import { useEffect, useState } from "react";

/** Heure courante "HH:MM" dans le fuseau donné (format 24 h). */
function formatTime(timeZone) {
  return new Intl.DateTimeFormat("fr-FR", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date());
}

/**
 * Heure locale en direct : une mini horloge à aiguilles suivie de l'heure
 * en chiffres. Le fuseau est fixe (celui du développeur), quel que soit
 * le pays du visiteur.
 */
export default function LocalClock({ timeZone, city, className = "" }) {
  const [time, setTime] = useState(() => formatTime(timeZone));

  useEffect(() => {
    // Vérifie chaque seconde ; React ne refait le rendu que quand la minute change.
    const timer = setInterval(() => setTime(formatTime(timeZone)), 1000);
    return () => clearInterval(timer);
  }, [timeZone]);

  const [hours, minutes] = time.split(":").map(Number);
  const minuteAngle = minutes * 6;
  const hourAngle = (hours % 12) * 30 + minutes * 0.5;

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-azure-600 dark:text-azure-400" aria-hidden="true">
        <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <line
          x1="10" y1="10" x2="10" y2="5.5"
          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
          transform={`rotate(${hourAngle} 10 10)`}
        />
        <line
          x1="10" y1="10" x2="10" y2="3.5"
          stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"
          transform={`rotate(${minuteAngle} 10 10)`}
        />
        <circle cx="10" cy="10" r="1" fill="currentColor" />
      </svg>
      <span>
        {city} <time className="font-semibold text-ink-900 dark:text-white tabular-nums">{time}</time>
      </span>
    </span>
  );
}
