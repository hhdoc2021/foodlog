import { useState } from 'react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { FoodRecordForm } from '@/features/food-records/food-record-form'
import { TodayFoodRecordsList } from '@/features/food-records/today-food-records-list'
import { DrinkRecordForm } from '@/features/drink-records/drink-record-form'
import { TodayDrinkRecordsList } from '@/features/drink-records/today-drink-records-list'
import { WaterRecordForm } from '@/features/water-records/water-record-form'
import { TodayWaterRecordsList } from '@/features/water-records/today-water-records-list'

type RecordMode = 'food' | 'drink' | 'water'

export function AddRecordPage() {
  const [mode, setMode] = useState<RecordMode>('food')

  return (
    <div>
      <h1 className="text-xl font-semibold">Add Record</h1>

      <ToggleGroup
        className="mt-3"
        variant="outline"
        value={[mode]}
        onValueChange={(values) => {
          if (values[0]) setMode(values[0] as RecordMode)
        }}
      >
        <ToggleGroupItem value="food">음식</ToggleGroupItem>
        <ToggleGroupItem value="drink">음료</ToggleGroupItem>
        <ToggleGroupItem value="water">물</ToggleGroupItem>
      </ToggleGroup>

      <div className="mt-4">
        {mode === 'food' && (
          <>
            <FoodRecordForm />
            <TodayFoodRecordsList />
          </>
        )}
        {mode === 'drink' && (
          <>
            <DrinkRecordForm />
            <TodayDrinkRecordsList />
          </>
        )}
        {mode === 'water' && (
          <>
            <WaterRecordForm />
            <TodayWaterRecordsList />
          </>
        )}
      </div>
    </div>
  )
}
