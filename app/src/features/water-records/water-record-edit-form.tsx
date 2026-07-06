import { useState } from 'react'
import { useNavigate } from 'react-router'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ErrorState } from '@/components/state/error-state'
import { ConfirmDeleteButton } from '@/components/shared/confirm-delete-button'
import { useUpdateWaterRecord } from './use-update-water-record'
import { useDeleteWaterRecord } from './use-delete-water-record'
import type { WaterRecord } from './types'

export function WaterRecordEditForm({ record }: { record: WaterRecord }) {
  const navigate = useNavigate()
  const [date, setDate] = useState(record.date)
  const [time, setTime] = useState(record.time.slice(0, 5))
  const [ml, setMl] = useState(String(record.ml))

  const updateMutation = useUpdateWaterRecord()
  const deleteMutation = useDeleteWaterRecord()

  function handleSave() {
    const mlValue = Number(ml)
    if (!mlValue || mlValue <= 0) return
    updateMutation.mutate(
      { id: record.id, date, time, ml: mlValue },
      { onSuccess: () => navigate(-1) },
    )
  }

  function handleDelete() {
    deleteMutation.mutate(record.id, { onSuccess: () => navigate(-1) })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-3">
        <div className="flex-1">
          <Label htmlFor="water-edit-date">날짜</Label>
          <Input
            id="water-edit-date"
            type="date"
            className="mt-1"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="flex-1">
          <Label htmlFor="water-edit-time">시간</Label>
          <Input
            id="water-edit-time"
            type="time"
            className="mt-1"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="water-edit-ml">섭취량 (ml)</Label>
        <Input
          id="water-edit-ml"
          type="number"
          min="1"
          className="mt-1"
          value={ml}
          onChange={(e) => setMl(e.target.value)}
        />
      </div>

      <Button
        onClick={handleSave}
        disabled={!ml || Number(ml) <= 0 || updateMutation.isPending}
      >
        {updateMutation.isPending ? '저장 중...' : '저장'}
      </Button>

      {updateMutation.isError && (
        <ErrorState
          message="저장에 실패했습니다. 다시 시도해 주세요."
          onRetry={handleSave}
        />
      )}

      <ConfirmDeleteButton
        onConfirm={handleDelete}
        isPending={deleteMutation.isPending}
      />

      {deleteMutation.isError && (
        <ErrorState
          message="삭제에 실패했습니다. 다시 시도해 주세요."
          onRetry={handleDelete}
        />
      )}
    </div>
  )
}
