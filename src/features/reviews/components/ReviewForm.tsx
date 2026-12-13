import { useState } from 'react'
import { Button, Input, Rate, message } from 'antd'
import { useLanguage } from '@/context/LanguageContext'
import type { Review, ReviewSubmit } from '@/features/reviews/types/review.types'
import { getUser } from '@/features/auth/services/auth'
import { addReview, updateReview } from '@/features/reviews/services/reviews'

const { TextArea } = Input

type ReviewFormProps = {
  review?: Review
  isReply?: boolean
  productId: number
  onSuccess?: () => void
  onCancel?: () => void
}

export function ReviewForm({
  isReply = false,
  review,
  productId,
  onSuccess,
  onCancel,
}: ReviewFormProps) {
  const { t } = useLanguage()
  const [rating, setRating] = useState(review?.rating || 0)
  const [comment, setComment] = useState(
    isReply ? review?.reply || '' : review?.comment || '',
  )
  const [saving, setSaving] = useState(false)
  const userId = getUser()?.id

  function resetForm() {
    setRating(0)
    setComment('')
  }

  async function handleSubmit() {
    if (!userId) return
    setSaving(true)

    try {
      if (isReply) {
        await updateReview(
          {
            id: review?.id,
            userId: review?.userId || userId,
            productId,
            rating: review?.rating || 0,
            comment: review?.comment || '',
            reply: comment.trim(),
          },
          undefined,
        )
      } else if (review?.id) {
        const payload: ReviewSubmit = {
          id: review.id,
          rating,
          comment: comment.trim(),
          productId,
          userId: review.userId || userId,
          reply: review.reply,
        }
        await updateReview(payload)
      } else {
        const payload: ReviewSubmit = {
          rating,
          comment: comment.trim(),
          productId,
          userId,
          reply: '',
        }
        await addReview(payload)
        resetForm()
      }

      onSuccess?.()
      onCancel?.()
    } catch {
      if (isReply) message.error(t.reviews.addReplyError)
      else if (review?.id) message.error(t.reviews.updateReviewError)
      else message.error(t.reviews.addReviewError)
    } finally {
      setSaving(false)
    }
  }


  function handleCancel() {
    resetForm()
    onCancel?.()
  }

  return (
    <div className="space-y-4">
      {!isReply && (
        <div>
          <p className="mb-2 text-sm text-neutral-600">{t.reviews.yourRating}</p>
          <Rate
            value={rating}
            onChange={setRating}
            className="!text-amber-400"
          />
        </div>
      )}
      <TextArea
        rows={4}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder={
          isReply ? t.reviews.replyPlaceholder : t.reviews.reviewPlaceholder
        }
      />
      <div className="flex flex-wrap gap-2">
        <Button
          type="primary"
          className="!bg-brand hover:!bg-brand/90"
          onClick={() => void handleSubmit()}
          loading={saving}
          disabled={(!isReply && !rating) || !comment.trim()}
        >
          {isReply ? t.reviews.submitReply : t.reviews.submitReview}
        </Button>
        <Button onClick={handleCancel} disabled={saving}>
          {t.reviews.cancel}
        </Button>
      </div>
    </div>
  )
}
