
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProductReview } from "../services/reviewsService";

export function useAddProductReview() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProductReview,

    onSuccess: async (_data, variables) => {
      // Refresh the reviews for the product that received the new review.
      await queryClient.invalidateQueries({
        queryKey: ["productReviews", variables.productId],
      });
    },
  });
}
