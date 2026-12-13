import { useState } from 'react'
import { Button, Modal, Rate, message } from 'antd'
import { DeleteOutlined, EditOutlined, StarFilled } from '@ant-design/icons'
import { useLanguage } from '@/context/LanguageContext'
import type { Review, ReviewSubmit } from '@/features/reviews/types/review.types'
import { deleteReview, updateReview } from '@/features/reviews/services/reviews'
import { ReviewForm } from '@/features/reviews/components/ReviewForm'

type ProductReviewItemProps = {
  review: Review
  currentUserId: string | null
  isAdmin: boolean
  productId: number
  onSuccess?: () => void
}

export function ProductReviewItem({
  review,
  currentUserId,
  isAdmin,
  productId,
  onSuccess,
}: ProductReviewItemProps) {
  const { t } = useLanguage()
  const [editing, setEditing] = useState(false)
  const [editingReply, setEditingReply] = useState(false)
  const [replying, setReplying] = useState(false)

  const isReviewOwner = Boolean(
    currentUserId && currentUserId === (review.user?.id ?? review.userId),
  )

  function handleSuccess() {
    setEditing(false)
    setEditingReply(false)
    setReplying(false)
    onSuccess?.()
  }

  function confirmDeleteReview() {
    Modal.confirm({
      title: t.reviews.deleteReviewConfirm,
      okText: t.reviews.delete,
      cancelText: t.reviews.cancel,
      okButtonProps: { danger: true },
      onOk: async () => {
        try {
          await deleteReview(review.id)
          message.success(t.reviews.reviewDeleted)
          onSuccess?.()
        } catch {
          message.error(t.reviews.deleteReviewError)
        }
      },
    })
  }

  function confirmDeleteReply() {
    Modal.confirm({
      title: t.reviews.deleteReplyConfirm,
      okText: t.reviews.delete,
      cancelText: t.reviews.cancel,
      okButtonProps: { danger: true },
      onOk: async () => {
        const payload: ReviewSubmit = {
          id: review.id,
          userId: review.userId,
          productId,
          rating: review.rating,
          comment: review.comment,
          reply: '',
        }
        try {
          await updateReview(payload)
          message.success(t.reviews.replyDeleted)
          onSuccess?.()
        } catch {
          message.error(t.reviews.deleteReplyError)
        }
      },
    })
  }

  return (
    <article className="border border-neutral-200 bg-white p-5 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-semibold">
            {review.user?.name || review.user?.email || '—'} 
          </p>
          { !editing && (
            <Rate
              disabled
              value={review.rating}
              character={<StarFilled />}
              className="!text-amber-400 mt-1 text-xs"
            />
          )}
        </div>

        {isReviewOwner && !editing && (
          <div className="flex gap-1">
            <Button
              type="text"
              size="small"
              icon={<EditOutlined />}
              onClick={() => setEditing(true)}
            >
              {t.reviews.edit}
            </Button>
            <Button
              type="text"
              size="small"
              danger
              icon={<DeleteOutlined />}
              onClick={confirmDeleteReview}
            >
              {t.reviews.delete}
            </Button>
          </div>
        )}
      </div>

      {editing ? (
        <div className="mt-4">
          <ReviewForm
            productId={productId}
            review={review}
            onSuccess={handleSuccess}
            onCancel={() => setEditing(false)}
          />
        </div>
      ) : (
        <p className="mt-3 text-sm leading-relaxed text-neutral-700">
          {review.comment}
        </p>
      )}

      {review.reply && (
        <div className="mt-4 border-s-2 border-neutral-200 ps-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <p className="text-sm text-neutral-600">{review.reply}</p>
            {isAdmin && !editingReply && (
              <div className="flex gap-1">
                <Button
                  type="text"
                  size="small"
                  icon={<EditOutlined />}
                  onClick={() => setEditingReply(true)}
                >
                  {t.reviews.edit}
                </Button>
                <Button
                  type="text"
                  size="small"
                  danger
                  icon={<DeleteOutlined />}
                  onClick={confirmDeleteReply}
                >
                  {t.reviews.delete}
                </Button>
              </div>
            )}
          </div>

          {editingReply && (
            <div className="mt-3">
              <ReviewForm
                productId={productId}
                review={review}
                isReply
                onSuccess={handleSuccess}
                onCancel={() => setEditingReply(false)}
              />
            </div>
          )}
        </div>
      )}

      {isAdmin && !review.reply && !replying && (
        <div className="mt-4">
          <button
            type="button"
            className="text-sm font-medium text-brand hover:underline"
            onClick={() => setReplying(true)}
          >
            {t.reviews.reply}
          </button>
        </div>
      )}

      {replying && (
        <div className="mt-4 border-s-2 border-neutral-200 ps-4">
          <ReviewForm
            productId={productId}
            review={review}
            isReply
            onSuccess={handleSuccess}
            onCancel={() => setReplying(false)}
          />
        </div>
      )}
    </article>
  )
}
