import { useEffect, useState } from 'react'
import { Button, Rate, Select, Slider, Switch } from 'antd'
import { useLanguage } from '@/context/LanguageContext'
import type { Category } from '@/features/categories/types/category.types'
import { getLocalizedText } from '@/lib/localized'

export type ProductsFilterValues = {
  priceRange: [number, number]
  categoryId: string | null
  bestSellerOnly: boolean
  minRating: number
}

type ProductsFiltersProps = {
  categories: Category[]
  priceBounds: [number, number]
  values: ProductsFilterValues
  onChange: (next: ProductsFilterValues) => void
  onClear: () => void
}

export function ProductsFilters({
  categories,
  priceBounds,
  values,
  onChange,
  onClear,
}: ProductsFiltersProps) {
  const { t, language } = useLanguage()
  const [minBound, maxBound] = priceBounds
  /** Local draft so dragging the slider doesn't hit the API every pixel */
  const [priceDraft, setPriceDraft] = useState(values.priceRange)

  useEffect(() => {
    setPriceDraft(values.priceRange)
  }, [values.priceRange])

  return (
    <aside className="space-y-8">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold tracking-tight">
          {t.productsPage.filters}
        </h2>
        <Button type="link" className="!px-0" onClick={onClear}>
          {t.productsPage.clearFilters}
        </Button>
      </div>

      <div className="space-y-3">
        <p className="text-sm font-medium">{t.productsPage.priceRange}</p>
        <Slider
          range
          min={minBound}
          max={maxBound}
          step={1}
          value={priceDraft}
          onChange={(range) => setPriceDraft(range as [number, number])}
          onChangeComplete={(range) =>
            onChange({
              ...values,
              priceRange: range as [number, number],
            })
          }
          tooltip={{ formatter: (value) => `$${value}` }}
        />
        <div className="flex justify-between text-xs text-neutral-500">
          <span>${priceDraft[0]}</span>
          <span>${priceDraft[1]}</span>
        </div>
      </div>

      <div className="space-y-3">
        <p className="text-sm font-medium">{t.productsPage.category}</p>
        <Select
          className="w-full"
          size="large"
          allowClear
          placeholder={t.productsPage.allCategories}
          value={values.categoryId ?? undefined}
          onChange={(categoryId) =>
            onChange({
              ...values,
              categoryId: categoryId ? String(categoryId) : null,
            })
          }
          options={categories.map((category) => ({
            value: String(category.id),
            label: getLocalizedText(category.name, language),
          }))}
        />
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium">{t.productsPage.bestSeller}</p>
        <Switch
          checked={values.bestSellerOnly}
          onChange={(bestSellerOnly) =>
            onChange({ ...values, bestSellerOnly })
          }
        />
      </div>

      <div className="space-y-3">
        <p className="text-sm font-medium">{t.productsPage.minRating}</p>
        <div className="flex flex-wrap items-center gap-3">
          <Rate
            allowClear
            value={values.minRating}
            onChange={(minRating) => onChange({ ...values, minRating })}
            className="!text-amber-400"
          />
          {values.minRating === 0 && (
            <span className="text-xs text-neutral-500">
              {t.productsPage.anyRating}
            </span>
          )}
        </div>
      </div>
    </aside>
  )
}
