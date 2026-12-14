import { ListChecks } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useMessages } from '@/lib/i18n'
import { doneItemsOn, type Records } from '@/lib/records'
import { itemKey, ROOMS, suiteNumber } from '@/lib/rooms'

interface TodaySheetProps {
  records: Records
  today: string
  onClose: () => void
}

/** Everything finished today, by anyone, latest first. Read only: undoing stays on the room's own card. */
export function TodaySheet({ records, today, onClose }: TodaySheetProps) {
  const t = useMessages()
  const items = doneItemsOn(records, ROOMS, today)
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="today-title"
        className="flex max-h-[85dvh] w-full max-w-md flex-col gap-3 rounded-t-3xl bg-background px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
        onClick={(event) => event.stopPropagation()}
      >
        <h2 id="today-title" className="flex items-center gap-2 text-xl font-semibold tabular-nums">
          <ListChecks className="size-5 text-done" aria-hidden="true" />
          {t.todayListTitle(t.day(today), items.length)}
        </h2>
        {items.length === 0 ? (
          <p className="rounded-xl bg-muted px-4 py-6 text-center text-base text-muted-foreground">{t.todayListEmpty}</p>
        ) : (
          <ul className="-mx-1 min-h-0 flex-1 divide-y divide-foreground/[0.06] overflow-y-auto px-1">
            {items.map(({ room, done }) => (
              <li key={itemKey(room)} className="grid grid-cols-[3.25rem_4.5rem_1fr] items-baseline gap-2 py-3 tabular-nums">
                <span className="text-sm text-muted-foreground">{done.doneAt.slice(11, 16)}</span>
                <span className="text-xl font-semibold">{suiteNumber(room.room)}</span>
                <span className="flex min-w-0 items-baseline justify-between gap-2 text-base">
                  <span>{t.taskShort[room.task]}</span>
                  <span className="truncate text-sm text-muted-foreground">{done.by}</span>
                </span>
              </li>
            ))}
          </ul>
        )}
        <Button variant="outline" className="h-14 shrink-0 text-lg" onClick={onClose}>
          {t.close}
        </Button>
      </div>
    </div>
  )
}
