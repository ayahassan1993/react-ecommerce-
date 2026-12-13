import { z } from 'zod'
import type { UploadFile } from 'antd'
import type { Messages } from '@/assets/i18n/en'

type AdminMessages = Messages['admin']

const nonEmptyString = (t: AdminMessages) =>
  z.string().trim().min(1, t.requiredField)

const localizedTextSchema = (t: AdminMessages) =>
  z.object({
    en: nonEmptyString(t),
    ar: nonEmptyString(t),
  })

const requiredFileList = (t: AdminMessages) =>
  z
    .array(z.custom<UploadFile>())
    .min(1, t.requiredField)
    .refine(
      (list) => list.some((file) => Boolean(file.originFileObj || file.url)),
      t.requiredField,
    )

export function createProductFormSchema(
  t: AdminMessages,
  options: { requireImage: boolean },
) {
  return z.object({
    name: localizedTextSchema(t),
    price: z.number({ error: t.requiredField }).min(0, t.requiredField),
    oldPrice: z.number().optional().nullable(),
    description: localizedTextSchema(t),
    categoryId: z.string().min(1, t.requiredField),
    stock: z.number({ error: t.requiredField }).min(0, t.requiredField),
    bestSeller: z.boolean(),
    file: options.requireImage
      ? requiredFileList(t)
      : z.array(z.custom<UploadFile>()).optional(),
  })
}

export type ProductFormValues = z.infer<
  ReturnType<typeof createProductFormSchema>
>
