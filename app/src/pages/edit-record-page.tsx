import { useParams } from 'react-router'
import { QueryState } from '@/components/state/query-state'
import { useFoodRecord } from '@/features/food-records/use-food-record'
import { FoodRecordEditForm } from '@/features/food-records/food-record-edit-form'
import { useDrinkRecord } from '@/features/drink-records/use-drink-record'
import { DrinkRecordEditForm } from '@/features/drink-records/drink-record-edit-form'
import { useWaterRecord } from '@/features/water-records/use-water-record'
import { WaterRecordEditForm } from '@/features/water-records/water-record-edit-form'

const RECORD_TYPE_LABELS = {
  food: '음식',
  drink: '음료',
  water: '물',
} as const

export function EditRecordPage() {
  const { type, id } = useParams()

  const isFood = type === 'food'
  const isDrink = type === 'drink'
  const isWater = type === 'water'

  const foodQuery = useFoodRecord(id ?? '', { enabled: isFood && !!id })
  const drinkQuery = useDrinkRecord(id ?? '', { enabled: isDrink && !!id })
  const waterQuery = useWaterRecord(id ?? '', { enabled: isWater && !!id })

  if (!id || (!isFood && !isDrink && !isWater)) {
    return (
      <div>
        <h1 className="text-xl font-semibold">기록 수정</h1>
        <p className="mt-4 text-sm text-muted-foreground">잘못된 경로입니다.</p>
      </div>
    )
  }

  const activeQuery = isFood ? foodQuery : isDrink ? drinkQuery : waterQuery

  return (
    <div>
      <h1 className="text-xl font-semibold">
        {isFood
          ? RECORD_TYPE_LABELS.food
          : isDrink
            ? RECORD_TYPE_LABELS.drink
            : RECORD_TYPE_LABELS.water}{' '}
        기록 수정
      </h1>
      <div className="mt-4">
        <QueryState
          isPending={activeQuery.isPending}
          isError={activeQuery.isError}
          error={activeQuery.error}
          onRetry={activeQuery.refetch}
        >
          {isFood && foodQuery.data && (
            <FoodRecordEditForm record={foodQuery.data} />
          )}
          {isDrink && drinkQuery.data && (
            <DrinkRecordEditForm record={drinkQuery.data} />
          )}
          {isWater && waterQuery.data && (
            <WaterRecordEditForm record={waterQuery.data} />
          )}
        </QueryState>
      </div>
    </div>
  )
}
