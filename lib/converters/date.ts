import { format } from 'date-fns';
import { TZDate } from '@date-fns/tz';

export function formatToTimeZone(timestamptz: string) {
  const zonedDate = new TZDate(timestamptz);
  return format(zonedDate, 'PPpp');
}
