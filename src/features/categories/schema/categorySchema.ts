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

export function createCategoryFormSchema(t: AdminMessages) {
  return z.object({
    name: localizedTextSchema(t),
    description: localizedTextSchema(t),
    image: requiredFileList(t),
  })
}

export type CategoryFormValues = z.infer<
  ReturnType<typeof createCategoryFormSchema>
>
