import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { useNavigate } from 'react-router'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { ErrorState } from '@/components/state/error-state'
import { ConfirmDeleteButton } from '@/components/shared/confirm-delete-button'
import { MEAL_TYPE_OPTIONS, MAX_IMAGE_BYTES } from './constants'
import { useUpdateFoodRecord } from './use-update-food-record'
import { useDeleteFoodRecord } from './use-delete-food-record'
import type { FoodRecord, MealType } from './types'

export function FoodRecordEditForm({ record }: { record: FoodRecord }) {
  const navigate = useNavigate()
  const [date, setDate] = useState(record.date)
  const [time, setTime] = useState(record.time.slice(0, 5))
  const [mealType, setMealType] = useState<MealType | null>(record.meal_type)
  const [foodName, setFoodName] = useState(record.food_name)
  const [memo, setMemo] = useState(record.memo ?? '')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(
    record.image_url,
  )
  const [imageError, setImageError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const updateMutation = useUpdateFoodRecord()
  const deleteMutation = useDeleteFoodRecord()

  function clearImage() {
    setImageFile(null)
    setImagePreviewUrl(null)
    setImageError(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setImageError('이미지 파일만 첨부할 수 있습니다.')
      return
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setImageError('이미지 용량은 8MB 이하여야 합니다.')
      return
    }

    setImageError(null)
    setImageFile(file)
    setImagePreviewUrl(URL.createObjectURL(file))
  }

  function handleSave() {
    updateMutation.mutate(
      {
        id: record.id,
        date,
        time,
        mealType,
        foodName: foodName.trim(),
        memo: memo.trim() || null,
        imageFile,
        existingImageUrl: record.image_url,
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
          <Label htmlFor="food-edit-date">날짜</Label>
          <Input
            id="food-edit-date"
            type="date"
            className="mt-1"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="flex-1">
          <Label htmlFor="food-edit-time">시간</Label>
          <Input
            id="food-edit-time"
            type="time"
            className="mt-1"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>
      </div>

      <div>
        <Label>식사 구분</Label>
        <ToggleGroup
          className="mt-1"
          variant="outline"
          value={mealType ? [mealType] : []}
          onValueChange={(values) => setMealType((values[0] as MealType) ?? null)}
        >
          {MEAL_TYPE_OPTIONS.map((opt) => (
            <ToggleGroupItem key={opt.value} value={opt.value}>
              {opt.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>

      <div>
        <Label htmlFor="food-edit-name">음식명</Label>
        <Input
          id="food-edit-name"
          className="mt-1"
          value={foodName}
          onChange={(e) => setFoodName(e.target.value)}
        />
      </div>

      <div>
        <Label htmlFor="food-edit-memo">메모</Label>
        <Textarea
          id="food-edit-memo"
          className="mt-1"
          placeholder="선택 사항"
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
        />
      </div>

      <div>
        <Label htmlFor="food-edit-image">사진 (선택)</Label>
        <Input
          id="food-edit-image"
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="mt-1"
          onChange={handleImageChange}
        />
        {imageError && (
          <p className="mt-1 text-xs text-destructive">{imageError}</p>
        )}
        {imagePreviewUrl && (
          <div className="mt-2 flex items-center gap-2">
            <img
              src={imagePreviewUrl}
              alt="미리보기"
              className="size-16 rounded-md object-cover"
            />
            <Button variant="ghost" size="icon-sm" onClick={clearImage}>
              <X />
            </Button>
          </div>
        )}
      </div>

      <Button
        onClick={handleSave}
        disabled={!foodName.trim() || updateMutation.isPending}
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
