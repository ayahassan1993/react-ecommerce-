import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import type { Review } from "@/features/reviews/types/review.types";
import { getRole, getUser } from "@/features/auth/services/auth";
import { getProductReviews, getReviews } from "@/features/reviews/services/reviews";
import { ReviewForm } from "@/features/reviews/components/ReviewForm";
import { ProductReviewItem } from "@/features/reviews/components/ProductReviewItem";
import { updateProductReviews } from "@/features/products/services/products";

type ReviewsProps = {
  /** When set, loads reviews for that product. When omitted, loads all (admin). */
  productId?: number;
  showHeader?: boolean;
  reloadProduct?: (ratingValue: number, ratingCount: number) => void;
};

export function Reviews({
  productId,
  showHeader = true,
  reloadProduct,
}: ReviewsProps) {
  const { t } = useLanguage();
  const user = getUser();
  const isAdmin = getRole() === "ADMIN";
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reloadKey, setReloadKey] = useState(0);

  function refreshReviews() {
    setReloadKey((key) => key + 1);
  }

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const data = productId
          ? await getProductReviews(controller.signal, productId)
          : await getReviews(controller.signal);
        if (controller.signal.aborted) return;
        setReviews(data);
        if (reloadKey > 0 && productId) await updateProductRating(data);
      } catch {
        if (controller.signal.aborted) return;
        setReviews([]);
      }
    }

    void load();
    return () => controller.abort();
  }, [productId, reloadKey]);

  async function updateProductRating(data: Review[]) {
    console.log(data);
    const reviewsRating =
      data.reduce((acc, review) => acc + review.rating, 0) / data.length;
    await updateProductReviews(productId ?? 0, reviewsRating, data.length);
    reloadProduct?.(reviewsRating, data.length);
  }

  return (
    <section
      className={
        showHeader
          ? "mt-16 border-t border-neutral-200 pt-12 md:mt-20"
          : undefined
      }
    >
      {showHeader && (
        <>
          <h2 className="text-2xl font-bold tracking-tight">
            {t.reviews.title}
            <small> ({reviews.length})</small>
          </h2>
          <p className="mt-2 text-sm text-neutral-600">{t.reviews.subtitle}</p>
        </>
      )}

      {user && productId != null && (
        <div className="mt-10 border border-neutral-200 bg-neutral-50 p-5 md:p-6">
          <h3 className="text-lg font-semibold">{t.reviews.writeReview}</h3>
          <div className="mt-4">
            <ReviewForm productId={productId} onSuccess={refreshReviews} />
          </div>
        </div>
      )}

      <div className={showHeader ? "mt-8 space-y-6" : "space-y-6"}>
        {reviews.length === 0 ? (
          <p className="text-sm text-neutral-500">{t.reviews.empty}</p>
        ) : (
          reviews.map((review) => (
            <ProductReviewItem
              key={review.id}
              review={review}
              currentUserId={user?.id ?? null}
              isAdmin={isAdmin}
              productId={productId ?? review.productId}
              onSuccess={refreshReviews}
            />
          ))
        )}
      </div>

      {productId && !user && (
        <p className="mt-8 text-sm text-neutral-600">
          <Link to="/login" className="font-medium text-brand hover:underline">
            {t.reviews.loginToReview}
          </Link>
        </p>
      )}
    </section>
  );
}
