import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  Button,
  Input,
  InputNumber,
  Select,
  Switch,
  Typography,
  Upload,
} from 'antd'
import ImgCrop from 'antd-img-crop'
import { ArrowLeftOutlined, PlusOutlined } from '@ant-design/icons'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useLanguage } from '@/context/LanguageContext'
import { useLoading } from '@/context/LoadingContext'
import { getLocalizedText } from '@/lib/localized'
import type { Category } from '@/features/categories/types/category.types'
import {
  createProductFormSchema,
  type ProductFormValues,
} from '@/features/products/schema/productSchema'
import { getCategories, uploadImage } from '@/features/categories/services/categories'
import {
  createProduct,
  getProductById,
  updateProduct,
} from '@/features/products/services/products'

const { Title, Paragraph } = Typography
const { TextArea } = Input

export function AdminAddProductPage() {
  const { t, language } = useLanguage()
  const { isLoading } = useLoading()
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)

  const [categories, setCategories] = useState<Category[]>([])
  /** Keep current image URL for edit when user doesn't upload a new file */
  const [existingImageUrl, setExistingImageUrl] = useState<string | null>(null)

  const requireImage = !isEdit || !existingImageUrl
  const schema = useMemo(
    () => createProductFormSchema(t.admin, { requireImage }),
    [t.admin, requireImage],
  )

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: { en: '', ar: '' },
      description: { en: '', ar: '' },
      price: 0,
      oldPrice: undefined,
      stock: 0,
      categoryId: '',
      bestSeller: false,
      file: [],
    },
  })

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      try {
        const cats = await getCategories(controller.signal)
        if (controller.signal.aborted) return
        setCategories(cats)

        if (!id) return

        const product = await getProductById(id, controller.signal)
        if (controller.signal.aborted) return

        setExistingImageUrl(product.image)
        reset({
          name: product.name,
          description: product.description,
          price: Number(product.price),
          oldPrice:
            product.oldPrice != null ? Number(product.oldPrice) : undefined,
          stock: Number(product.stock),
          categoryId: String(
            product.category_id ?? product.category?.id ?? '',
          ),
          bestSeller: Boolean(product.bestSeller),
          file: [],
        })
      } catch {
        if (controller.signal.aborted) return
      }
    }

    void load()
    return () => controller.abort()
  }, [id, reset])

  const onSubmit = async (data: ProductFormValues) => {
    try {
      const uploaded = data.file?.[0]?.originFileObj
      let image = existingImageUrl ?? ''

      if (uploaded) {
        image = await uploadImage(uploaded)
      } else if (!isEdit || !image) {
        return
      }

      const { file: _file, ...rest } = data
      const payload = {
        ...rest,
        oldPrice: rest.oldPrice ?? undefined,
        image,
      }

      if (isEdit && id) {
        await updateProduct(id, payload)
      } else {
        await createProduct(payload)
      }
      navigate('/admin/products')
    } catch (error) {
      console.error(error)
    }
  }

  const busy = isLoading || isSubmitting

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <Link
          to="/admin/products"
          className="mb-4 inline-flex items-center gap-2 btn-link text-black"
        >
          <ArrowLeftOutlined />
          {t.admin.backToProducts}
        </Link>

        <Title level={3} className="!mb-1">
          {isEdit ? t.admin.editProductTitle : t.admin.addProductTitle}
        </Title>
        <Paragraph type="secondary" className="!mb-0">
          {isEdit ? t.admin.editProductSubtitle : t.admin.addProductSubtitle}
        </Paragraph>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="max-w-xl grid gap-4 lg:grid-cols-2"
      >
        <div className="space-y-1.5">
          <label htmlFor="product-name-en" className="text-sm font-medium">
            {t.admin.productNameEn}
          </label>
          <Controller
            name="name.en"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="product-name-en"
                size="large"
                placeholder={t.admin.productNameEnPlaceholder}
                status={errors.name?.en ? 'error' : undefined}
              />
            )}
          />
          {errors.name?.en && (
            <p className="text-sm text-red-500">{errors.name.en.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="product-name-ar" className="text-sm font-medium">
            {t.admin.productNameAr}
          </label>
          <Controller
            name="name.ar"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                id="product-name-ar"
                size="large"
                placeholder={t.admin.productNameArPlaceholder}
                status={errors.name?.ar ? 'error' : undefined}
              />
            )}
          />
          {errors.name?.ar && (
            <p className="text-sm text-red-500">{errors.name.ar.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="product-price" className="text-sm font-medium">
            {t.admin.productPrice}
          </label>
          <Controller
            name="price"
            control={control}
            render={({ field }) => (
              <InputNumber
                id="product-price"
                size="large"
                min={0}
                className="!w-full"
                placeholder={t.admin.productPricePlaceholder}
                status={errors.price ? 'error' : undefined}
                value={field.value}
                onChange={(value) => field.onChange(value ?? undefined)}
              />
            )}
          />
          {errors.price && (
            <p className="text-sm text-red-500">{errors.price.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="product-old-price" className="text-sm font-medium">
            {t.admin.productOldPrice}
            <span className="text-xs text-neutral-500 ml-1 rtl:ml-0 rtl:mr-1">({t.admin.optional})</span>
          </label>
          <Controller
            name="oldPrice"
            control={control}
            render={({ field }) => (
              <InputNumber
                id="product-old-price"
                size="large"
                min={0}
                className="!w-full"
                placeholder={t.admin.productOldPricePlaceholder}
                value={field.value ?? undefined}
                onChange={(value) => field.onChange(value ?? undefined)}
              />
            )}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="product-stock" className="text-sm font-medium">
            {t.admin.productStock}
          </label>
          <Controller
            name="stock"
            control={control}
            render={({ field }) => (
              <InputNumber
                id="product-stock"
                size="large"
                min={0}
                className="!w-full"
                placeholder={t.admin.productStockPlaceholder}
                status={errors.stock ? 'error' : undefined}
                value={field.value}
                onChange={(value) => field.onChange(value ?? 0)}
              />
            )}
          />
          {errors.stock && (
            <p className="text-sm text-red-500">{errors.stock.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="product-category" className="text-sm font-medium">
            {t.admin.productCategory}
          </label>
          <Controller
            name="categoryId"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                id="product-category"
                size="large"
                className="!w-full"
                placeholder={t.admin.productCategoryPlaceholder}
                status={errors.categoryId ? 'error' : undefined}
                options={categories.map((c) => ({
                  value: String(c.id),
                  label: getLocalizedText(c.name, language),
                }))}
              />
            )}
          />
          {errors.categoryId && (
            <p className="text-sm text-red-500">{errors.categoryId.message}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="product-desc-en" className="text-sm font-medium">
            {t.admin.productDescriptionEn}
          </label>
          <Controller
            name="description.en"
            control={control}
            render={({ field }) => (
              <TextArea
                {...field}
                id="product-desc-en"
                rows={4}
                placeholder={t.admin.productDescriptionPlaceholder}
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
          <label htmlFor="product-desc-ar" className="text-sm font-medium">
            {t.admin.productDescriptionAr}
          </label>
          <Controller
            name="description.ar"
            control={control}
            render={({ field }) => (
              <TextArea
                {...field}
                id="product-desc-ar"
                rows={4}
                placeholder={t.admin.productDescriptionPlaceholder}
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

        <div className="space-y-1.5">
          <p className="text-sm font-medium">{t.admin.productBestSeller}</p>
          <Controller
            name="bestSeller"
            control={control}
            render={({ field }) => (
              <Switch checked={field.value} onChange={field.onChange} />
            )}
          />
        </div>

        <div className="col-span-2 flex flex-wrap gap-4">
          {isEdit && existingImageUrl && (
            <div>
              <p className="mb-2 text-sm text-neutral-500">
                {t.admin.currentImage}
              </p>
              <img
                src={existingImageUrl}
                alt=""
                className="h-24 w-24 rounded object-cover"
              />
            </div>
          )}

          <div className="space-y-1.5">
            <p className="text-sm font-medium">{t.admin.productImage}</p>
            <Controller
              name="file"
              control={control}
              render={({ field }) => (
                <ImgCrop rotationSlider aspect={1 / 1.3} quality={1}>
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
                </ImgCrop>
              )}
            />
            {errors.file && (
              <p className="text-sm text-red-500">
                {errors.file.message ?? t.admin.requiredField}
              </p>
            )}
          </div>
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
            {isEdit ? t.admin.saveChanges : t.admin.saveProduct}
          </Button>
          <Link to="/admin/products">
            <Button size="large" disabled={busy}>
              {t.admin.cancel}
            </Button>
          </Link>
        </div>
      </form>
    </div>
  )
}
