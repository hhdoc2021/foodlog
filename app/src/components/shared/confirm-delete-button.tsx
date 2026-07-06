import { useState } from 'react'
import { Button } from '@/components/ui/button'

interface ConfirmDeleteButtonProps {
  onConfirm: () => void
  isPending: boolean
}

export function ConfirmDeleteButton({
  onConfirm,
  isPending,
}: ConfirmDeleteButtonProps) {
  const [confirming, setConfirming] = useState(false)

  if (!confirming) {
    return (
      <Button variant="destructive" onClick={() => setConfirming(true)}>
        삭제
      </Button>
    )
  }

  return (
    <div className="flex items-center justify-between gap-2 rounded-lg border border-destructive/30 p-3">
      <span className="text-sm text-muted-foreground">
        정말 삭제할까요? 되돌릴 수 없습니다.
      </span>
      <div className="flex shrink-0 gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={isPending}
          onClick={() => setConfirming(false)}
        >
          취소
        </Button>
        <Button
          variant="destructive"
          size="sm"
          disabled={isPending}
          onClick={onConfirm}
        >
          {isPending ? '삭제 중...' : '삭제'}
        </Button>
      </div>
    </div>
  )
}
