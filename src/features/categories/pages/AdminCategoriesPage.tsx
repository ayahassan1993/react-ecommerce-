import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button, Space, Table, Typography, Image, Alert, Modal, message } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons'
import { useLanguage } from '@/context/LanguageContext'
import type { Category } from '@/features/categories/types/category.types'
import { getLocalizedText } from '@/lib/localized'
import {
  deleteCategory as deleteCategoryApi,
  getCategories,
} from '@/features/categories/services/categories'

const { Title, Paragraph } = Typography

export function AdminCategoriesPage() {
  const { t, language } = useLanguage()
  const [categories, setCategories] = useState<Category[]>([])
  const [error, setError] = useState<string | null>(null)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [idToDelete, setIdToDelete] = useState<string | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function fetchCategories() {
      try {
        const data = await getCategories(controller.signal)
        if (controller.signal.aborted) return
        setCategories(data)
        setError(null)
      } catch {
        if (controller.signal.aborted) return
        setError(t.home.categoriesError)
        setCategories([])
      }
    }

    void fetchCategories()
    return () => controller.abort()
  }, [t.home.categoriesError])

  const handleDelete = async (id: string) => {
    setIsDeleteModalOpen(true)
    setIdToDelete(id)
  }

  const handleDeleteConfirm = async () => {
    try {
      await deleteCategoryApi(idToDelete || '')
      setCategories((prev) => prev.filter((c) => c.id !== idToDelete || ''))
      message.success(t.admin.categoryDeletedSuccessfully)
    } catch {
      message.error(t.home.categoriesError)
    } finally {
      setIsDeleteModalOpen(false)
      setIdToDelete(null)
    }
  }

  const columns: ColumnsType<Category> = [
    {
      title: t.admin.categoryImage,
      dataIndex: 'image',
      key: 'image',
      width: 90,
      render: (image: string, record) => (
        <Image
          src={image}
          alt={getLocalizedText(record.name, language)}
          width={56}
          height={56}
          className="rounded object-cover"
          preview={false}
        />
      ),
    },
    {
      title: t.admin.categoryName,
      dataIndex: 'name',
      key: 'name',
      render: (_: Category['name'], record) =>
        getLocalizedText(record.name, language),
    },
    {
      title: t.admin.categoryDescription,
      dataIndex: 'description',
      key: 'description',
      ellipsis: true,
      render: (_: Category['description'], record) =>
        getLocalizedText(record.description, language),
    },
    {
      title: t.admin.actions,
      key: 'actions',
      width: 140,
      render: (_: unknown, record: Category) => (
        <Space>
          <Button
            type="text"
            icon={<EditOutlined />}
            aria-label={t.admin.edit}
          />
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            aria-label={t.admin.delete}
            onClick={() => void handleDelete(record.id)}
          />
        </Space>
      ),
    },
  ]

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Title level={3} className="!mb-1">
            {t.admin.categories}
          </Title>
          <Paragraph type="secondary" className="!mb-0">
            {t.admin.categoriesSubtitle}
          </Paragraph>
        </div>

        <Link to="/admin/categories/add">
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className="!bg-brand hover:!bg-brand/90"
          >
            {t.admin.addCategory}
          </Button>
        </Link>
      </div>

      <Modal
        open={isDeleteModalOpen}
        onCancel={() => setIsDeleteModalOpen(false)}
        onOk={() => void handleDeleteConfirm()}
      >
        <p>{t.admin.deleteCategoryConfirmation}</p>
      </Modal>
      {error ? (
        <Alert message={error} type="error" />
      ) : (
        <Table
          rowKey="id"
          columns={columns}
          dataSource={categories}
          pagination={{ pageSize: 8 }}
          scroll={{ x: 640 }}
        />
      )}
    </div>
  )
}
