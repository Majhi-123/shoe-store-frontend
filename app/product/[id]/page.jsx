// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import api from "../../../lib/api";
// import { Card, CardContent } from "../../../components/ui/card";
// import { Badge } from "../../../components/ui/badge";
// import { Button } from "../../../components/ui/button";

// export default function ProductPage() {
//   const { id } = useParams();
//   const router = useRouter();

//   const [product, setProduct] = useState(null);

//   useEffect(() => {
//     if (!id) return;

//     api
//       .get(`/product/${id}`)
//       .then((res) => setProduct(res.data))
//       .catch((err) => console.error(err));
//   }, [id]);

//   if (!product) return <div className="p-6">Loading...</div>;

//   return (
//     <div className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
//       <img
//         src={`http://localhost:3005/${product.imageUrl}`}
//         className="w-full h-96 object-cover rounded"
//       />

//       <div>
//         <h1 className="text-3xl font-bold">{product.name}</h1>
//         <p className="text-gray-600 mt-2">{product.description}</p>

//         <p className="mt-4 text-xl font-semibold">₹{product.price}</p>

//         {product.stock > 0 ? (
//           <Badge className="bg-green-600 mt-3">In Stock</Badge>
//         ) : (
//           <Badge className="bg-red-600 mt-3">Out of Stock</Badge>
//         )}

//         <div className="mt-6 flex gap-3">
//           <Button>Add to Cart</Button>
//           <Button variant="outline" onClick={() => router.push("/cart")}>
//             Go to Cart
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import api from "../../../lib/api";
// import { Card, CardContent } from "../../../components/ui/card";
// import { Badge } from "../../../components/ui/badge";
// import { Button } from "../../../components/ui/button";

// export default function ProductPage() {
//   const { id } = useParams();
//   const router = useRouter();

//   const [product, setProduct] = useState(null);

//   useEffect(() => {
//     if (!id) return;

//     api
//       .get(`/product/${id}`)
//       .then((res) => setProduct(res.data))
//       .catch((err) => console.error(err));
//   }, [id]);

//   // ⭐ Add to cart function
//   async function addToCart() {
//     try {
//       await api.post("/cart/add", {
//         productId: product.id,
//         quantity: 1,
//       });

//       alert("Added to cart!");
//     } catch (err) {
//       console.error(err);
//       alert("Please login to add items to cart");
//     }
//   }

//   if (!product) return <div className="p-6">Loading...</div>;

//   return (
//     <div className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
//       <img
//         src={`http://localhost:3005/${product.imageUrl}`}
//         className="w-full h-96 object-cover rounded"
//       />

//       <div>
//         <h1 className="text-3xl font-bold">{product.name}</h1>
//         <p className="text-gray-600 mt-2">{product.description}</p>

//         <p className="mt-4 text-xl font-semibold">₹{product.price}</p>

//         {product.stock > 0 ? (
//           <Badge className="bg-green-600 mt-3">In Stock</Badge>
//         ) : (
//           <Badge className="bg-red-600 mt-3">Out of Stock</Badge>
//         )}

//         <div className="mt-6 flex gap-3">
//           <Button onClick={addToCart}>Add to Cart</Button>
//           <Button variant="outline" onClick={() => router.push("/cart")}>
//             Go to Cart
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api from "../../../lib/api";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";

export default function ProductPage() {
  const { id } = useParams();
  const router = useRouter();

  const [product, setProduct] = useState(null);

  useEffect(() => {
    if (!id) return;

    api
      .get(`/product/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  // ⭐ Add to Cart
  const addToCart = async () => {
    try {
      await api.post("/cart/add", {
        productId: Number(id),
        quantity: 1,
      });

      alert("Added to cart!");
    } catch (err) {
      console.error(err);
      alert("Please login to add items to cart");
    }
  };

  if (!product) return <div className="p-6">Loading...</div>;

  return (
    <div className="max-w-4xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <img
        src={`http://localhost:3005/${product.imageUrl}`}
        className="w-full h-96 object-cover rounded"
        alt={product.name}
      />

      <div>
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-gray-600 mt-2">{product.description}</p>

        <p className="mt-4 text-xl font-semibold">₹{product.price}</p>

        {product.stock > 0 ? (
          <Badge className="bg-green-600 mt-3">In Stock</Badge>
        ) : (
          <Badge className="bg-red-600 mt-3">Out of Stock</Badge>
        )}

        <div className="mt-6 flex gap-3">
          <Button onClick={addToCart}>Add to Cart</Button>

          <Button variant="outline" onClick={() => router.push("/cart")}>
            Go to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}
