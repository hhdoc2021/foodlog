import { useState } from 'react'
import { useNavigate } from 'react-router'
import { ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { ErrorState } from '@/components/state/error-state'
import { ConfirmDeleteButton } from '@/components/shared/confirm-delete-button'
import {
  DRINK_CATEGORY_OPTIONS,
  DRINK_CATEGORY_UNIT,
  DRINK_UNIT_LABELS,
} from './constants'
import { useUpdateDrinkRecord } from './use-update-drink-record'
import { useDeleteDrinkRecord } from './use-delete-drink-record'
import type { DrinkCategory, DrinkRecord } from './types'

export function DrinkRecordEditForm({ record }: { record: DrinkRecord }) {
  const navigate = useNavigate()
  const [date, setDate] = useState(record.date)
  const [time, setTime] = useState(record.time.slice(0, 5))
  const [category, setCategory] = useState<DrinkCategory | ''>(
    record.category ?? '',
  )
  const [drinkName, setDrinkName] = useState(record.drink_name)
  const [amount, setAmount] = useState(record.amount?.toString() ?? '')

  const updateMutation = useUpdateDrinkRecord()
  const deleteMutation = useDeleteDrinkRecord()
  const unitLabel = category ? DRINK_UNIT_LABELS[DRINK_CATEGORY_UNIT[category]] : null

  function handleSave() {
    updateMutation.mutate(
      {
        id: record.id,
        date,
        time,
        category: category || null,
        drinkName: drinkName.trim(),
        amount: amount.trim() ? Number(amount.trim()) : null,
      },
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
          <Label htmlFor="drink-edit-date">날짜</Label>
          <Input
            id="drink-edit-date"
            type="date"
            className="mt-1"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="flex-1">
          <Label htmlFor="drink-edit-time">시간</Label>
          <Input
            id="drink-edit-time"
            type="time"
            className="mt-1"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="drink-edit-category">카테고리</Label>
        <div className="relative mt-1">
          <Select
            id="drink-edit-category"
            value={category}
            onChange={(e) => setCategory(e.target.value as DrinkCategory | '')}
          >
            <option value="">선택 안 함</option>
            {DRINK_CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </Select>
          <ChevronDown className="pointer-events-none absolute top-1/2 right-2 size-4 -translate-y-1/2 text-muted-foreground" />
        </div>
      </div>

      <div>
        <Label htmlFor="drink-edit-name">음료/주류 이름</Label>
        <Input
          id="drink-edit-name"
          className="mt-1"
          value={drinkName}
          onChange={(e) => setDrinkName(e.target.value)}
        />
      </div>

      <div>
        <Label htmlFor="drink-edit-amount">수량</Label>
        <div className="mt-1 flex items-center gap-2">
          <Input
            id="drink-edit-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.1"
            placeholder="예: 300"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
          <span className="w-8 shrink-0 text-sm text-muted-foreground">
            {unitLabel ?? '단위'}
          </span>
        </div>
      </div>

      <Button
        onClick={handleSave}
        disabled={!drinkName.trim() || updateMutation.isPending}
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
