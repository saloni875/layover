import { create } from "zustand";
import { persist } from "zustand/middleware";

const useCartStore = create(
    persist(
        (set) => ({
            cartItems: [],

            addToCart: (product, selectedColor) => {
                const productId = product._id || product.id;

                set((state) => {
                    const existingItem = state.cartItems.find(
                        (item) =>
                            (item._id || item.id) === productId &&
                            item.selectedColor === selectedColor
                    );

                    if (existingItem) {
                        return {
                            cartItems: state.cartItems.map((item) =>
                                (item._id || item.id) === productId &&
                                item.selectedColor === selectedColor
                                    ? {
                                        ...item,
                                        quantity: item.quantity + 1,
                                    }
                                    : item
                            ),
                        };
                    }

                    return {
                        cartItems: [
                            ...state.cartItems,
                            {
                                ...product,
                                id: productId,
                                quantity: 1,
                                selectedColor,
                            },
                        ],
                    };
                });
            },

            removeFromCart: (id, selectedColor) => {
                set((state) => ({
                    cartItems: state.cartItems.filter(
                        (item) =>
                            !(
                                (item._id || item.id) === id &&
                                item.selectedColor === selectedColor
                            )
                    ),
                }));
            },

            clearCart: () => set({ cartItems: [] }),
        }),
        {
            name: "shopwithsamy-cart",
        }
    )
);

export default useCartStore;