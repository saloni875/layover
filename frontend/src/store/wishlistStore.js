import { create } from "zustand";
import { persist } from "zustand/middleware";

const useWishlistStore = create(
    persist(
        (set) => ({
            wishlistItems: [],

            toggleWishlist: (product) => {
                const productId = String(product.id || product._id);

                set((state) => {
                    const alreadyExists = state.wishlistItems.some(
                        (item) => String(item.id || item._id) === productId
                    );

                    if (alreadyExists) {
                        return {
                            wishlistItems: state.wishlistItems.filter(
                                (item) => String(item.id || item._id) !== productId
                            ),
                        };
                    }

                    return {
                        wishlistItems: [
                            ...state.wishlistItems,
                            {
                                ...product,
                                id: productId,
                            },
                        ],
                    };
                });
            },

            clearWishlist: () => set({ wishlistItems: [] }),
        }),
        {
            name: "shopwithsamy-wishlist",
        }
    )
);

export default useWishlistStore;