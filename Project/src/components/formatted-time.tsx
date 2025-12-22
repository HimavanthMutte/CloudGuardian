import { format } from 'date-fns'

export default function FormattedTime({ timestamp }: { timestamp: string }) {
  if (!timestamp) return null

  const date = new Date(timestamp)
  if (isNaN(date.getTime())) return null

  return <>{format(date, 'yyyy-MM-dd HH:mm:ss')}</>
}
