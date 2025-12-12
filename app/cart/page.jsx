// "use client";

// import { useEffect, useState } from "react";
// import api from "../../lib/api";
// import { Button } from "../../components/ui/button";
// import { Card, CardContent } from "../../components/ui/card";

// export default function CartPage() {
//   const [cart, setCart] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [updatingId, setUpdatingId] = useState(null);

//   // Fetch cart
//   const loadCart = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/cart");
//       setCart(res.data);
//     } catch (err) {
//       console.error("Failed to load cart", err);
//       alert("Could not load cart. Make sure you're logged in.");
//       setCart(null);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     loadCart();
//   }, []);

//   // Update quantity for a cart item
//   const updateQuantity = async (itemId, newQty) => {
//     if (newQty < 1) return;
//     try {
//       setUpdatingId(itemId);
//       await api.patch(`/cart/item/${itemId}`, { quantity: newQty });
//       await loadCart();
//     } catch (err) {
//       console.error("Update failed", err);
//       alert("Failed to update quantity.");
//     } finally {
//       setUpdatingId(null);
//     }
//   };

//   // Remove item
//   const removeItem = async (itemId) => {
//     if (!confirm("Remove this item from cart?")) return;
//     try {
//       await api.delete(`/cart/item/${itemId}`);
//       await loadCart();
//     } catch (err) {
//       console.error("Remove failed", err);
//       alert("Failed to remove item.");
//     }
//   };

//   // Checkout — creates Stripe session and redirects
//   const checkout = async () => {
//     try {
//       const res = await api.post("/payment/checkout");
//       // redirect to Stripe Checkout
//       if (res.data && res.data.url) {
//         window.location.href = res.data.url;
//       } else {
//         alert("Checkout failed.");
//       }
//     } catch (err) {
//       console.error("Checkout failed", err);
//       alert("Checkout failed. Make sure you're logged in.");
//     }
//   };

//   if (loading) return <div className="p-6">Loading cart...</div>;
//   if (!cart || !cart.items || cart.items.length === 0)
//     return (
//       <div className="p-6">
//         <h1 className="text-2xl font-bold mb-4">My Cart</h1>
//         <p>Your cart is empty.</p>
//       </div>
//     );

//   // compute total client-side (backend should also maintain total)
//   const total = cart.items.reduce(
//     (acc, it) => acc + Number(it.product.price) * Number(it.quantity),
//     0
//   );

//   return (
//     <div className="p-6 max-w-3xl mx-auto">
//       <h1 className="text-2xl font-bold mb-4">My Cart</h1>

//       <div className="space-y-4 mb-6">
//         {cart.items.map((item) => (
//           <Card key={item.id}>
//             <CardContent className="flex gap-4 items-center">
//               <img
//                 src={`http://localhost:3005/${item.product.imageUrl}`}
//                 alt={item.product.name}
//                 className="w-24 h-24 object-cover rounded"
//               />

//               <div className="flex-1">
//                 <div className="flex justify-between items-start">
//                   <div>
//                     <h2 className="font-semibold">{item.product.name}</h2>
//                     <p className="text-sm text-gray-600">
//                       ₹{item.product.price}
//                     </p>
//                   </div>

//                   <div className="text-right">
//                     <p className="font-medium">₹{item.product.price * item.quantity}</p>
//                     <p className="text-xs text-gray-500">Item ID: {item.id}</p>
//                   </div>
//                 </div>

//                 <div className="mt-3 flex items-center gap-2">
//                   <button
//                     className="px-2 py-1 border rounded"
//                     onClick={() => updateQuantity(item.id, item.quantity - 1)}
//                     disabled={updatingId === item.id}
//                   >
//                     -
//                   </button>

//                   <div className="px-3">{item.quantity}</div>

//                   <button
//                     className="px-2 py-1 border rounded"
//                     onClick={() => updateQuantity(item.id, item.quantity + 1)}
//                     disabled={updatingId === item.id}
//                   >
//                     +
//                   </button>

//                   <button
//                     className="ml-4 text-sm text-red-600"
//                     onClick={() => removeItem(item.id)}
//                   >
//                     Remove
//                   </button>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>
//         ))}
//       </div>

//       <div className="p-4 border rounded">
//         <div className="flex justify-between items-center mb-4">
//           <div>
//             <p className="text-sm text-gray-600">Subtotal</p>
//             <p className="text-2xl font-bold">₹{total}</p>
//           </div>

//           <div className="flex flex-col gap-2 w-48">
//             <Button onClick={checkout} className="w-full">
//               Checkout
//             </Button>
//             <Button variant="outline" onClick={loadCart} className="w-full">
//               Refresh
//             </Button>
//           </div>
//         </div>

//         <p className="text-xs text-gray-500">
//           Note: Checkout will open Stripe Checkout in a new page.
//         </p>
//       </div>
//     </div>
//   );
// }


// "use client";

// import { useEffect, useState } from "react";
// import api from "../../lib/api";
// import { Button } from "../../components/ui/button";
// import { Card, CardContent } from "../../components/ui/card";

// export default function CartPage() {
//   const [cart, setCart] = useState(null);

//   // ⭐ Fetch cart
//   const loadCart = () => {
//     api
//       .get("/cart")
//       .then((res) => setCart(res.data))
//       .catch(() => setCart({ items: [] }));
//   };

//   useEffect(() => {
//     loadCart();
//   }, []);

//   // ⭐ Increase quantity
//   const increaseQty = async (item) => {
//     await api.post("/cart/add", {
//       productId: item.productId,
//       quantity: 1,
//     });
//     loadCart();
//   };

//   // ⭐ Decrease quantity
//   const decreaseQty = async (item) => {
//     await api.post("/cart/update", {
//       productId: item.productId,
//       quantity: item.quantity - 1,
//     });
//     loadCart();
//   };

//   // ⭐ Remove item
//   const removeItem = async (item) => {
//     await api.post("/cart/remove", {
//       productId: item.productId,
//     });
//     loadCart();
//   };

//   if (!cart) return <div className="p-6">Loading...</div>;

//   if (cart.items.length === 0)
//     return <div className="p-6 text-xl">Your cart is empty 🛒</div>;

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-4">My Cart</h1>

//       {cart.items.map((item) => (
//         <Card key={item.id} className="mb-4">
//           <CardContent className="flex gap-4 p-4 items-center">
//             <img
//               src={`http://localhost:3005/${item.product.imageUrl}`}
//               className="h-24 w-24 object-cover rounded"
//             />

//             <div className="flex-1">
//               <h2 className="font-semibold">{item.product.name}</h2>
//               <p className="text-gray-600">₹{item.product.price}</p>

//               <div className="flex items-center gap-3 mt-2">
//                 <Button size="sm" onClick={() => decreaseQty(item)}>-</Button>
//                 <span>{item.quantity}</span>
//                 <Button size="sm" onClick={() => increaseQty(item)}>+</Button>
//               </div>
//             </div>

//             <Button variant="destructive" onClick={() => removeItem(item)}>
//               Remove
//             </Button>
//           </CardContent>
//         </Card>
//       ))}

//       <div className="text-right mt-6">
//         <h2 className="text-xl font-bold">
//           Total: ₹{cart.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0)}
//         </h2>

//         <Button
//           className="mt-3"
//           onClick={() => (window.location.href = "/checkout")}
//         >
//           Proceed to Checkout
//         </Button>
//       </div>
//     </div>
//   );
// }




// "use client";

// import { useEffect, useState } from "react";
// import api from "../../lib/api";
// import { Button } from "../../components/ui/button";
// import { Card, CardContent } from "../../components/ui/card";

// export default function CartPage() {
//   const [cart, setCart] = useState(null);

//   const loadCart = () => {
//     api
//       .get("/cart/my")
//       .then((res) => setCart(res.data))
//       .catch(() => setCart({ items: [] }));
//   };

//   useEffect(() => {
//     loadCart();
//   }, []);

//   if (!cart) return <div className="p-6">Loading...</div>;

//   if (!cart.items || cart.items.length === 0)
//     return <div className="p-6 text-xl">Your cart is empty 🛒</div>;

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-4">My Cart</h1>

//       {cart.items.map((item) => (
//         <Card key={item.id} className="mb-4">
//           <CardContent className="flex gap-4 p-4 items-center">
//             <img
//               src={`http://localhost:3005/${item.product.imageUrl}`}
//               className="h-24 w-24 object-cover rounded"
//             />

//             <div className="flex-1">
//               <h2 className="font-semibold">{item.product.name}</h2>
//               <p className="text-gray-600">₹{item.product.price}</p>

//               <div className="flex items-center gap-3 mt-2">
//                 <Button size="sm">-</Button>
//                 <span>{item.quantity}</span>
//                 <Button size="sm">+</Button>
//               </div>
//             </div>

//             <Button variant="destructive">Remove</Button>
//           </CardContent>
//         </Card>
//       ))}

//       <div className="text-right mt-6">
//         <h2 className="text-xl font-bold">
//           Total: ₹
//           {cart.items.reduce(
//             (sum, i) => sum + i.product.price * i.quantity,
//             0
//           )}
//         </h2>

//         <Button className="mt-3">Proceed to Checkout</Button>
//       </div>
//     </div>
//   );
// }


// "use client";

// import { useEffect, useState } from "react";
// import api from "../../lib/api";
// import { Button } from "../../components/ui/button";
// import { Card, CardContent } from "../../components/ui/card";

// export default function CartPage() {
//   const [cart, setCart] = useState(null);

//   // ⭐ Fetch cart (correct API: /cart/my)
//   const loadCart = () => {
//     api
//       .get("/cart/my")
//       .then((res) => setCart(res.data))
//       .catch(() => setCart({ items: [] }));
//   };

//   useEffect(() => {
//     loadCart();
//   }, []);
//   // ⭐ Increase quantity
//   const increaseQty = async (item) => {
//     await api.post("/cart/add", {
//       productId: item.productId,
//       quantity: 1,
//     });

//     loadCart();
//   };

//   // ⭐ Decrease quantity
//   const decreaseQty = async (item) => {
//     if (item.quantity <= 1) return; // avoid negative qty

//     await api.patch(`/cart/update/${item.id}`, {
//       quantity: item.quantity - 1,
//     });

//     loadCart();
//   };

//   // ⭐ Remove item
//   const removeItem = async (item) => {
//     await api.delete(`/cart/remove/${item.id}`);
//     loadCart();
//   };

//   // ⭐ Proceed to checkout → Stripe API
//   const checkout = async () => {
//     try {
//       const res = await api.post("/payment/checkout");
//       window.location.href = res.data.url; // redirect to Stripe checkout
//     } catch (err) {
//       alert("You must be logged in to checkout.");
//       console.error(err);
//     }
//   };

//   if (!cart) return <div className="p-6">Loading...</div>;

//   if (!cart.items || cart.items.length === 0)
//     return <div className="p-6 text-xl">Your cart is empty 🛒</div>;

//   return (
//     <div className="max-w-3xl mx-auto p-6">
//       <h1 className="text-2xl font-bold mb-4">My Cart</h1>

//       {cart.items.map((item) => (
//         <Card key={item.id} className="mb-4">
//           <CardContent className="flex gap-4 p-4 items-center">
//             <img
//               src={`http://localhost:3005/${item.product.imageUrl}`}
//               className="h-24 w-24 object-cover rounded"
//             />

//             <div className="flex-1">
//               <h2 className="font-semibold">{item.product.name}</h2>
//               <p className="text-gray-600">₹{item.product.price}</p>

//               <div className="flex items-center gap-3 mt-2">
//                 <Button size="sm">-</Button>
//                 <span>{item.quantity}</span>
//                 <Button size="sm">+</Button>
//               </div>
//             </div>

//             <Button variant="destructive">Remove</Button>
//           </CardContent>
//         </Card>
//       ))}

//       <div className="text-right mt-6">
//         <h2 className="text-xl font-bold">
//           Total: ₹
//           {cart.items.reduce(
//             (sum, i) => sum + i.product.price * i.quantity,
//             0
//           )}
//         </h2>

//         <Button className="mt-3">Proceed to Checkout</Button>
//       </div>
//     </div>
//   );
// }



"use client";

import { useEffect, useState } from "react";
import api from "../../lib/api";
import { Button } from "../../components/ui/button";
import { Card, CardContent } from "../../components/ui/card";

export default function CartPage() {
  const [cart, setCart] = useState(null);

  // ⭐ Fetch cart correctly using /cart/my
  const loadCart = () => {
    api
      .get("/cart/my")
      .then((res) => setCart(res.data))
      .catch(() => setCart({ items: [] }));
  };

  useEffect(() => {
    loadCart();
  }, []);

  // ⭐ Increase quantity — uses /cart/add
  const increaseQty = async (item) => {
    try {
      await api.post("/cart/add", {
        productId: item.productId,
        quantity: 1,
      });
      loadCart();
    } catch (err) {
      console.error(err);
    }
  };

  // ⭐ Decrease quantity — uses /cart/update/:itemId
  const decreaseQty = async (item) => {
    if (item.quantity <= 1) return;

    try {
      await api.patch(`/cart/update/${item.id}`, {
        quantity: item.quantity - 1,
      });
      loadCart();
    } catch (err) {
      console.error(err);
    }
  };

  // ⭐ Remove item — uses DELETE /cart/remove/:itemId
  const removeItem = async (item) => {
    try {
      await api.delete(`/cart/remove/${item.id}`);
      loadCart();
    } catch (err) {
      console.error(err);
    }
  };

  // ⭐ Checkout → Stripe
  const checkout = async () => {
    try {
      const res = await api.post("/payment/checkout");
      window.location.href = res.data.url; // redirect to Stripe checkout
    } catch (err) {
      alert("You must be logged in to checkout.");
      console.error(err);
    }
  };

  if (!cart) return <div className="p-6">Loading...</div>;

  if (!cart.items || cart.items.length === 0)
    return <div className="p-6 text-xl">Your cart is empty 🛒</div>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">My Cart</h1>

      {cart.items.map((item) => (
        <Card key={item.id} className="mb-4">
          <CardContent className="flex gap-4 p-4 items-center">

            {/* Product Image */}
            <img
              src={`http://localhost:3005/${item.product.imageUrl}`}
              className="h-24 w-24 object-cover rounded"
            />

            {/* Product Details */}
            <div className="flex-1">
              <h2 className="font-semibold">{item.product.name}</h2>
              <p className="text-gray-600">₹{item.product.price}</p>

              {/* Quantity Controls */}
              <div className="flex items-center gap-3 mt-2">

                <Button size="sm" onClick={() => decreaseQty(item)}>
                  -
                </Button>

                <span>{item.quantity}</span>

                <Button size="sm" onClick={() => increaseQty(item)}>
                  +
                </Button>

              </div>
            </div>

            {/* Remove Button */}
            <Button variant="destructive" onClick={() => removeItem(item)}>
              Remove
            </Button>
          </CardContent>
        </Card>
      ))}

      {/* Total + Checkout */}
      <div className="text-right mt-6">
        <h2 className="text-xl font-bold">
          Total: ₹
          {cart.items.reduce(
            (sum, i) => sum + i.product.price * i.quantity,
            0
          )}
        </h2>

        <Button className="mt-3" onClick={checkout}>
          Proceed to Checkout
        </Button>
      </div>
    </div>
  );
}
