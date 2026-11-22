
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { useParams } from "react-router-dom";

import { supabase } from "@/lib/supabase";
import { useProductReviews } from "../hooks/useProductReviews";
import { useAddProductReview } from "../hooks/useAddProductReview";

function getReviewErrorMessage(error: unknown) {
  // PostgreSQL unique constraint violation:
  // The user has already reviewed this product.
  if (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    error.code === "23505"
  ) {
    return "شما قبلاً برای این محصول نظر ثبت کرده‌اید.";
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "ثبت نظر با مشکل مواجه شد. لطفاً دوباره تلاش کنید.";
}

export default function Reviewsection() {
  const { id } = useParams();
  const productId = Number(id);

  const isValidProductId =
    Number.isInteger(productId) && productId > 0;

  // Fetch existing reviews.
  const {
    data: reviews,
    isPending,
    isError,
  } = useProductReviews(productId);

  // Mutation for adding a review.
  const addReview = useAddProductReview();

  // Authentication state.
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);

  // Form state.
  const [reviewerName, setReviewerName] = useState("");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  // Submission messages.
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState("");

  // Check whether the customer has a real Supabase session.
  useEffect(() => {
    let isMounted = true;

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isMounted) return;

      setIsAuthenticated(Boolean(session?.user));
      setAuthLoading(false);
    });

    const checkAuthentication = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (!isMounted) return;

      setIsAuthenticated(!error && Boolean(user));
      setAuthLoading(false);
    };

    void checkAuthentication();

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSubmitError("");
    setSubmitSuccess("");

    if (!isValidProductId) {
      setSubmitError("شناسه محصول معتبر نیست.");
      return;
    }

    if (!isAuthenticated) {
      setSubmitError("برای ثبت نظر ابتدا وارد حساب کاربری خود شوید.");
      return;
    }

    try {
      await addReview.mutateAsync({
        productId,
        reviewerName,
        rating,
        comment,
      });

      // Clear the comment after successful submission.
      setComment("");
      setRating(5);

      setSubmitSuccess("نظر شما با موفقیت ثبت شد.");
    } catch (error) {
      setSubmitError(getReviewErrorMessage(error));
    }
  };

  const clearMessages = () => {
    setSubmitError("");
    setSubmitSuccess("");
  };

  return (
    <section
      dir="rtl"
      className="mt-12  border-t border-zinc-200 pt-10 text-right"
    >
      <h2 className="mb-6 text-xl font-bold text-zinc-900">
        نظرات خریداران
      </h2>

     
      {/* -------------------------------- */}
      {/* Existing reviews                 */}
      {/* -------------------------------- */}

      <div className="flex flex-col items-center space-y-4">
        {isPending && (
          <p className="py-5 text-sm text-zinc-500">
            در حال بارگذاری نظرات...
          </p>
        )}

        {isError && (
          <p className="py-5 text-sm text-red-600">
            دریافت نظرات با مشکل مواجه شد.
          </p>
        )}

        {!isPending && !isError && reviews?.length === 0 && (
          <p className="py-5 text-sm text-zinc-500">
            هنوز نظری برای این محصول ثبت نشده است.
          </p>
        )}

        {!isPending &&
          !isError &&
          reviews?.map((review) => (
            <div
              key={review.id}
              className="w-full max-w-2xl rounded-xl bg-zinc-100 p-5"
            >
              <div className="mb-3 flex flex-col items-end justify-between gap-3">
                <div className="flex items-center gap-5">
                  <p className="text-xs text-zinc-400">
                    {new Date(review.created_at).toLocaleDateString(
                      "fa-IR"
                    )}
                  </p>

                  <h3 className="font-bold text-zinc-900">
                    {review.reviewer_name}
                  </h3>
                </div>

                <div className="flex items-center gap-1 text-xl font-bold">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      className={
                        index < review.rating
                          ? "text-yellow-400"
                          : "text-zinc-300"
                      }
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>

              <p className="leading-7 text-zinc-600">
                {review.comment}
              </p>
            </div>
          ))}
      </div>

 {/* -------------------------------- */}
      {/* Add review form                  */}
      {/* -------------------------------- */}

      <div className="mx-auto mb-10 w-full max-w-2xl rounded-xl border border-zinc-200 bg-white p-5">
        <h3 className="mb-5 text-lg font-bold text-zinc-900">
          ثبت نظر شما
        </h3>

        {authLoading ? (
          <p className="text-sm text-zinc-500">
            در حال بررسی وضعیت ورود...
          </p>
        ) : !isValidProductId ? (
          <p className="text-sm text-red-600">
            شناسه محصول معتبر نیست.
          </p>
        ) : !isAuthenticated ? (
          <p className="rounded-lg bg-amber-50 p-4 text-sm leading-7 text-amber-800">
            برای ثبت نظر درباره این محصول، ابتدا وارد حساب کاربری خود شوید.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Reviewer name */}
            <div>
              <label
                htmlFor="reviewerName"
                className="mb-2 block text-sm font-medium text-zinc-700"
              >
                نام نمایشی
              </label>

              <input
                id="reviewerName"
                type="text"
                value={reviewerName}
                onChange={(event) => {
                  setReviewerName(event.target.value);
                  clearMessages();
                }}
                minLength={2}
                maxLength={60}
                required
                placeholder="نام خود را وارد کنید"
                className="w-full rounded-lg border border-zinc-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Rating */}
            <div>
              <p className="mb-2 text-sm font-medium text-zinc-700">
                امتیاز شما
              </p>

              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      setRating(value);
                      clearMessages();
                    }}
                    aria-label={`${value} ستاره`}
                    aria-pressed={rating === value}
                    className={`text-3xl transition ${
                      value <= rating
                        ? "text-yellow-400"
                        : "text-zinc-300"
                    } hover:scale-110`}
                  >
                    ★
                  </button>
                ))}

                <span className="mr-2 text-sm text-zinc-500">
                  {rating} از ۵
                </span>
              </div>
            </div>

            {/* Comment */}
            <div>
              <label
                htmlFor="reviewComment"
                className="mb-2 block text-sm font-medium text-zinc-700"
              >
                متن نظر
              </label>

              <textarea
                id="reviewComment"
                value={comment}
                onChange={(event) => {
                  setComment(event.target.value);
                  clearMessages();
                }}
                minLength={10}
                maxLength={1000}
                required
                rows={5}
                placeholder="تجربه خود را درباره این محصول بنویسید..."
                className="w-full resize-y rounded-lg border border-zinc-300 px-4 py-3 leading-7 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />

              <p className="mt-1 text-xs text-zinc-400">
                {comment.length} / ۱۰۰۰ کاراکتر
              </p>
            </div>

            {/* Error message */}
            {submitError && (
              <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                {submitError}
              </p>
            )}

            {/* Success message */}
            {submitSuccess && (
              <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                {submitSuccess}
              </p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={addReview.isPending}
              className="w-full rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {addReview.isPending
                ? "در حال ثبت نظر..."
                : "ثبت نظر"}
            </button>
          </form>
        )}
      </div>




    </section>
  );
}
