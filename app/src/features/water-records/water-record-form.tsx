import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ErrorState } from '@/components/state/error-state'
import { QUICK_ADD_AMOUNTS_ML } from './constants'
import { useCreateWaterRecord } from './use-create-water-record'

export function WaterRecordForm() {
  const [customMl, setCustomMl] = useState('')
  const mutation = useCreateWaterRecord()

  function handleQuickAdd(ml: number) {
    mutation.mutate(ml)
  }

  function handleCustomSave() {
    const ml = Number(customMl)
    if (!ml || ml <= 0) return
    mutation.mutate(ml, { onSuccess: () => setCustomMl('') })
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        {QUICK_ADD_AMOUNTS_ML.map((ml) => (
          <Button
            key={ml}
            variant="outline"
            className="flex-1"
            disabled={mutation.isPending}
            onClick={() => handleQuickAdd(ml)}
          >
            +{ml}ml
          </Button>
        ))}
      </div>

      <div>
        <Label htmlFor="water-custom-ml">직접 입력 (ml)</Label>
        <div className="mt-1 flex gap-2">
          <Input
            id="water-custom-ml"
            type="number"
            min="1"
            placeholder="예: 350"
            value={customMl}
            onChange={(e) => setCustomMl(e.target.value)}
          />
          <Button
            disabled={!customMl || Number(customMl) <= 0 || mutation.isPending}
            onClick={handleCustomSave}
          >
            저장
          </Button>
        </div>
      </div>

      {mutation.isError && (
        <ErrorState
          message="저장에 실패했습니다. 다시 시도해 주세요."
          onRetry={() => {
            if (mutation.variables !== undefined) {
              mutation.mutate(mutation.variables)
            }
          }}
        />
      )}
    </div>
  )
}
