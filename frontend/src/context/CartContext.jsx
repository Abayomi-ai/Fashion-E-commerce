import { createContext, useState, useEffect, useContext } from 'react';
import axios from 'axios';
import AuthContext from './AuthContext';

// Create a context for shopping cart state
const CartContext = createContext();

/**
 * CartProvider component that manages the shopping cart across the application
 */
export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]); // Array of items in the cart
    const { user } = useContext(AuthContext); // Access auth state to sync with DB

    // On mount, load cart from localStorage (for guest users or pre-sync)
    useEffect(() => {
        const storedCart = localStorage.getItem('cartItems');
        if (storedCart) {
            setCartItems(JSON.parse(storedCart));
        }

    }, []);

    /**
     * Sync local cart with backend when a user logs in
     */
    useEffect(() => {
        if (user) {
            const syncCart = async () => {
                try {
                    // Fetch existing cart from the database
                    const { data } = await axios.get('/api/cart', {
                        headers: { Authorization: `Bearer ${user.token}` }
                    });

                    // Logic: If there are items in local storage, merge them into the DB cart
                    const localCart = JSON.parse(localStorage.getItem('cartItems')) || [];
                    if (localCart.length > 0) {
                        const { data: mergedCart } = await axios.post('/api/cart/sync', { cartItems: localCart }, {
                            headers: { Authorization: `Bearer ${user.token}` }
                        });
                        setCartItems(mergedCart); // Update UI with merged cart
                        localStorage.removeItem('cartItems'); // Clear local proof after successful sync
                    } else {
                        // If no local items, just use what's in the DB
                        setCartItems(data);
                    }

                } catch (error) {
                    console.error("Cart sync failed", error);
                }
            };
            syncCart();
        }
    }, [user]);

    /**
     * Add an item to the cart or update its quantity/options
     */
    const addToCart = async (product, qty, size, color) => {
        // Construct the cart item object
        const item = {
            product: product.product || product._id,
            name: product.name,
            image: product.image,
            price: product.price,
            qty,
            size,
            color
        };

        if (user) {
            // If logged in, persist to database via API
            try {
                const { data } = await axios.post('/api/cart', item, {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                setCartItems(data);
            } catch (error) {
                console.error("Add to cart failed", error);
            }
        } else {
            // Guest mode: Manage cart in local React state and localStorage
            const existingItem = cartItems.find(x =>
                x.product.toString() === item.product.toString() &&
                x.size.toString() === (item.size || '').toString() &&
                (x.color || '').toString() === (item.color || '').toString()
            );
            let newItems;
            if (existingItem) {
                // Increment quantity of existing item
                newItems = cartItems.map(x =>
                    (x.product.toString() === item.product.toString() &&
                        x.size.toString() === (item.size || '').toString() &&
                        (x.color || '').toString() === (item.color || '').toString())
                        ? { ...x, qty: Number(x.qty) + Number(item.qty) }
                        : x
                );
            } else {
                // Add new item to array
                newItems = [...cartItems, item];
            }
            setCartItems(newItems);
            localStorage.setItem('cartItems', JSON.stringify(newItems));
        }
    };

    /**
     * Remove an item from the cart
     */
    const removeFromCart = async (id) => {
        if (user) {
            // If logged in, delete from DB via API
            try {
                const { data } = await axios.delete(`/api/cart/${id}`, {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                setCartItems(data);
            } catch (error) {
                console.error("Remove form cart failed", error);
            }
        } else {
            // Guest mode: Filter out the item and update localStorage
            const newItems = cartItems.filter(x => x.product !== id);
            setCartItems(newItems);
            localStorage.setItem('cartItems', JSON.stringify(newItems));
        }
    };

    /**
     * Clear all items from the cart (e.g., after successful checkout)
     */
    const clearCart = async () => {
        if (user) {
            try {
                await axios.delete('/api/cart', {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
            } catch (error) {
                console.error("Clear cart failed", error);
            }
        }
        setCartItems([]);
        localStorage.removeItem('cartItems');
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export default CartContext;
