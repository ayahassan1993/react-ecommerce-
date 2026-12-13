import { Link, useNavigate } from 'react-router-dom'
import { Button, Space, Table, Typography, Image, Tag, message, Modal } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { DeleteOutlined, EditOutlined, PlusOutlined } from '@ant-design/icons'
import { useLanguage } from '@/context/LanguageContext'
import type { Product } from '@/features/products/types/product.types'
import { getLocalizedText } from '@/lib/localized'
import { deleteProduct, getProducts } from '@/features/products/services/products'
import { useEffect, useState } from 'react'

const { Title, Paragraph } = Typography

export function AdminProductsPage() {
  const { t, language } = useLanguage()
  const [products, setProducts] = useState<Product[]>([])
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [idToDelete, setIdToDelete] = useState<number | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const controller = new AbortController()

    async function fetchProducts() {
      try {
        const data = await getProducts(controller.signal)
        if (controller.signal.aborted) return
        setProducts(data)
      } catch (error) {
        if (controller.signal.aborted) return
        console.error(error)
        setProducts([])
      }
    }

    void fetchProducts()
    return () => controller.abort()
  }, [])

  const handleDelete = (id: number) => {
    setIsDeleteModalOpen(true)
    setIdToDelete(id)
  }

  const handleDeleteConfirm = async () => {
    if (idToDelete == null) return
    try {
      await deleteProduct(String(idToDelete))
      setProducts((prev) => prev.filter((c) => c.id !== idToDelete))
      message.success(t.admin.productDeletedSuccessfully)
    } catch {
      message.error(t.admin.productDeletedError)
    } finally {
      setIsDeleteModalOpen(false)
      setIdToDelete(null)
    }
  }

  const columns: ColumnsType<Product> = [
    {
      title: t.admin.productImage,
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
      title: t.admin.productName,
      dataIndex: 'name',
      key: 'name',
      render: (_: Product['name'], record) =>
        getLocalizedText(record.name, language),
    },
    {
      title: t.admin.productPrice,
      dataIndex: 'price',
      key: 'price',
      width: 140,
      render: (price: number, record) => (
        <span className="inline-flex items-center gap-2">
          <span>${price}</span>
          {record.oldPrice != null && (
            <span className="text-red-800 line-through text-xs">
              ${record.oldPrice}
            </span>
          )}
        </span>
      ),
    },
    {
      title: t.admin.productStock,
      dataIndex: 'stock',
      key: 'stock',
      width: 90,
    },
    {
      title: t.admin.productRating,
      dataIndex: 'rating',
      key: 'rating',
      width: 90,
      render: (rating: number | null | undefined) => rating ?? 0,
    },
    {
      title: t.admin.productBestSeller,
      dataIndex: 'bestSeller',
      key: 'bestSeller',
      width: 120,
      render: (bestSeller: boolean) =>
        bestSeller ? (
          <Tag color="green">{t.admin.yes}</Tag>
        ) : (
          <Tag>{t.admin.no}</Tag>
        ),
    },
    {
      title: t.admin.actions,
      key: 'actions',
      width: 120,
      render: (_, record) => (
        <Space>
          <Button
            type="text"
            icon={<EditOutlined />}
            aria-label={t.admin.edit}
            onClick={() => navigate(`/admin/products/edit/${record?.id}`)}
          />
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            aria-label={t.admin.delete}
            onClick={() => handleDelete(record?.id)}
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
            {t.admin.products}
          </Title>
          <Paragraph type="secondary" className="!mb-0">
            {t.admin.productsSubtitle}
          </Paragraph>
        </div>

        <Link to="/admin/products/add">
          <Button
            type="primary"
            icon={<PlusOutlined />}
            className="!bg-brand hover:!bg-brand/90"
          >
            {t.admin.addProduct}
          </Button>
        </Link>
      </div>

      <Table
        rowKey="id"
        columns={columns}
        dataSource={products}
        pagination={{ pageSize: 8 }}
        scroll={{ x: 900 }}
      />
      <Modal
        open={isDeleteModalOpen}
        onCancel={() => setIsDeleteModalOpen(false)}
        onOk={() => void handleDeleteConfirm()}
      >
        <p>{t.admin.deleteProductConfirmation}</p>
      </Modal>
    </div>
  )
}
