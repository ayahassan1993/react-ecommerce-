import { Link, useNavigate } from 'react-router-dom'
import { Button, Input, Typography, Upload } from 'antd'
import { ArrowLeftOutlined, PlusOutlined } from '@ant-design/icons'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLanguage } from '@/context/LanguageContext'
import { useLoading } from '@/context/LoadingContext'
import {
  createCategoryFormSchema,
  type CategoryFormValues,
} from '@/features/categories/schema/categorySchema'
import type { CreateCategoryPayload } from '@/features/categories/types/category.types'
import { createCategory, uploadImage } from '@/features/categories/services/categories'

const { Title, Paragraph } = Typography
const { TextArea } = Input

export function AdminAddCategoryPage() {
  const { t } = useLanguage()
  const { isLoading } = useLoading()
  const navigate = useNavigate()

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(createCategoryFormSchema(t.admin)),
    defaultValues: {
      name: { en: '', ar: '' },
      description: { en: '', ar: '' },
      image: [],
    },
  })

  const onSubmit = async (data: CategoryFormValues) => {
    const file = data.image[0]?.originFileObj
    if (!file) return

    const image = await uploadImage(file)

    const payload: CreateCategoryPayload = {
      name: data.name,
      description: data.description,
      image,
    }

    await createCategory(payload)
    navigate('/admin/categories')
  }

  const busy = isLoading || isSubmitting

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <Link
          to="/admin/categories"
          className="mb-4 inline-flex items-center gap-2 btn-link text-black"
        >
          <ArrowLeftOutlined />
          {t.admin.backToCategories}
        </Link>

        <Title level={3} className="!mb-1">
          {t.admin.addCategoryTitle}
        </Title>
        <Paragraph type="secondary" className="!mb-0">
          {t.admin.addCategorySubtitle}
        </Paragraph>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-xl grid gap-4 lg:grid-cols-2"
      >
        <div className="space-y-1.5">
          <label htmlFor="category-name-en" className="text-sm font-medium">
            {t.admin.categoryNameEn}
          </label>
          <Controller
            name="name.en"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="category-name-en"
                size="large"
                placeholder={t.admin.categoryNameEnPlaceholder}
                status={errors.name?.en ? 'error' : undefined}
              />
            )}
          />
          {errors.name?.en && (
            <p className="text-sm text-red-500">{errors.name.en.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="category-name-ar" className="text-sm font-medium">
            {t.admin.categoryNameAr}
          </label>
          <Controller
            name="name.ar"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="category-name-ar"
                size="large"
                placeholder={t.admin.categoryNameArPlaceholder}
                status={errors.name?.ar ? 'error' : undefined}
              />
            )}
          />
          {errors.name?.ar && (
            <p className="text-sm text-red-500">{errors.name.ar.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="category-desc-en" className="text-sm font-medium">
            {t.admin.categoryDescriptionEn}
          </label>
          <Controller
            name="description.en"
            control={control}
            render={({ field }) => (
              <TextArea
                {...field}
                id="category-desc-en"
                rows={4}
                placeholder={t.admin.categoryDescriptionEnPlaceholder}
                status={errors.description?.en ? 'error' : undefined}
              />
            )}
          />
          {errors.description?.en && (
            <p className="text-sm text-red-500">
              {errors.description.en.message}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="category-desc-ar" className="text-sm font-medium">
            {t.admin.categoryDescriptionAr}
          </label>
          <Controller
            name="description.ar"
            control={control}
            render={({ field }) => (
              <TextArea
                {...field}
                id="category-desc-ar"
                rows={4}
                placeholder={t.admin.categoryDescriptionArPlaceholder}
                status={errors.description?.ar ? 'error' : undefined}
              />
            )}
          />
          {errors.description?.ar && (
            <p className="text-sm text-red-500">
              {errors.description.ar.message}
            </p>
          )}
        </div>

        <div className="col-span-2 space-y-1.5">
          <p className="text-sm font-medium">{t.admin.categoryImage}</p>
          <Controller
            name="image"
            control={control}
            render={({ field }) => (
              <Upload
                listType="picture-card"
                maxCount={1}
                beforeUpload={() => false}
                fileList={field.value}
                onChange={({ fileList }) => field.onChange(fileList)}
                className="w-full"
              >
                <div>
                  <PlusOutlined />
                  <div className="mt-2">{t.admin.uploadImage}</div>
                </div>
              </Upload>
            )}
          />
          {errors.image && (
            <p className="text-sm text-red-500">
              {errors.image.message ?? t.admin.requiredField}
            </p>
          )}
        </div>

        <div className="col-span-2 flex flex-wrap gap-3">
          <Button
            type="primary"
            htmlType="submit"
            size="large"
            loading={busy}
            disabled={busy}
            className="!bg-brand hover:!bg-brand/90"
          >
            {t.admin.saveCategory}
          </Button>
          <Link to="/admin/categories">
            <Button size="large" disabled={busy}>
              {t.admin.cancel}
            </Button>
          </Link>
        </div>
      </form>
    </div>
  )
}
