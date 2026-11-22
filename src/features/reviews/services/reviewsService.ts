
import { supabase } from "@/lib/supabase";

export type ProductReview = {
  id: number;
  product_id: number;
  reviewer_name: string;
  rating: number;
  comment: string;
  is_demo: boolean;
  created_at: string;
  user_id: string | null;
};

export type CreateProductReviewInput = {
  productId: number;
  reviewerName: string;
  rating: number;
  comment: string;
};

// Get all reviews for a product.
export async function getProductReviews(productId: number) {
  const { data, error } = await supabase
    .from("reviews")
    .select(`
      id,
      product_id,
      reviewer_name,
      rating,
      comment,
      is_demo,
      created_at,
      user_id
    `)
    .eq("product_id", productId)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

// Create a review for the currently authenticated user.
export async function createProductReview({
  productId,
  reviewerName,
  rating,
  comment,
}: CreateProductReviewInput) {
  // Get the actual Supabase user.
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("برای ثبت نظر ابتدا وارد حساب کاربری خود شوید.");
  }

  // Basic validation before sending the request.
  const cleanName = reviewerName.trim();
  const cleanComment = comment.trim();

  if (!Number.isInteger(productId) || productId <= 0) {
    throw new Error("شناسه محصول معتبر نیست.");
  }

  if (cleanName.length < 2 || cleanName.length > 60) {
    throw new Error("نام باید بین ۲ تا ۶۰ کاراکتر باشد.");
  }

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new Error("امتیاز باید بین ۱ تا ۵ باشد.");
  }

  if (cleanComment.length < 10 || cleanComment.length > 1000) {
    throw new Error("متن نظر باید بین ۱۰ تا ۱۰۰۰ کاراکتر باشد.");
  }

  const { data, error } = await supabase
    .from("reviews")
    .insert({
      product_id: productId,
      user_id: user.id,
      reviewer_name: cleanName,
      rating,
      comment: cleanComment,
      is_demo: false,
    })
    .select(`
      id,
      product_id,
      reviewer_name,
      rating,
      comment,
      is_demo,
      created_at,
      user_id
    `)
    .single();

  if (error) throw error;

  return data;
}
