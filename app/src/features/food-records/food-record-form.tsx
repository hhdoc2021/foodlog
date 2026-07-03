import { useRef, useState } from 'react'
import type { ChangeEvent } from 'react'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { ErrorState } from '@/components/state/error-state'
import { getNowDateInputValue, getNowTimeInputValue } from '@/lib/datetime'
import { MEAL_TYPE_OPTIONS, MAX_IMAGE_BYTES } from './constants'
import { useCreateFoodRecord } from './use-create-food-record'
import type { MealType } from './types'

export function FoodRecordForm() {
  const [date, setDate] = useState(getNowDateInputValue)
  const [time, setTime] = useState(getNowTimeInputValue)
  const [mealType, setMealType] = useState<MealType | null>(null)
  const [foodName, setFoodName] = useState('')
  const [memo, setMemo] = useState('')
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null)
  const [imageError, setImageError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const mutation = useCreateFoodRecord()

  function clearImage() {
    if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl)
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

    if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl)
    setImageError(null)
    setImageFile(file)
    setImagePreviewUrl(URL.createObjectURL(file))
  }

  function handleSave() {
    mutation.mutate(
      { date, time, mealType, foodName: foodName.trim(), memo: memo.trim() || null, imageFile },
      {
        onSuccess: () => {
          setFoodName('')
          setMemo('')
          clearImage()
          setDate(getNowDateInputValue())
          setTime(getNowTimeInputValue())
        },
      },
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-3">
        <div className="flex-1">
          <Label htmlFor="food-date">날짜</Label>
          <Input
            id="food-date"
            type="date"
            className="mt-1"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>
        <div className="flex-1">
          <Label htmlFor="food-time">시간</Label>
          <Input
            id="food-time"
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
        <Label htmlFor="food-name">음식명</Label>
        <Input
          id="food-name"
          className="mt-1"
          placeholder="예: 김치찌개"
          value={foodName}
          onChange={(e) => setFoodName(e.target.value)}
        />
      </div>

      <div>
        <Label htmlFor="food-memo">메모</Label>
        <Textarea
          id="food-memo"
          className="mt-1"
          placeholder="선택 사항"
          value={memo}
          onChange={(e) => setMemo(e.target.value)}
        />
      </div>

      <div>
        <Label htmlFor="food-image">사진 (선택)</Label>
        <Input
          id="food-image"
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
        disabled={!foodName.trim() || mutation.isPending}
      >
        {mutation.isPending ? '저장 중...' : '저장'}
      </Button>

      {mutation.isError && (
        <ErrorState
          message="저장에 실패했습니다. 다시 시도해 주세요."
          onRetry={handleSave}
        />
      )}
    </div>
  )
}
