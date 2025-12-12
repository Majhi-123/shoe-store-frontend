// "use client";

// import { useEffect, useState } from "react";
// import api from "../lib/api";
// import { Card, CardContent } from "../components/ui/card";
// import { Badge } from "../components/ui/badge";

// export default function Home() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     api.get("/product").then((res) => setProducts(res.data));
//   }, []);

//   return (
//     <div>
//       <h1 className="text-2xl font-bold mb-4">Products</h1>

//       <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
//         {products.map((p) => (
//           <Card
//             key={p.id}
//             className="cursor-pointer hover:shadow-lg transition"
//             onClick={() => (window.location.href = `/product/${p.id}`)}
//           >
//             <CardContent className="p-4">

//               <img
//                 src={`http://localhost:3005/${p.imageUrl}`}
//                 className="h-40 w-full object-cover rounded"
//               />

//               <h2 className="font-semibold mt-2">{p.name}</h2>
//               <p className="text-sm text-gray-500">₹{p.price}</p>

//               {p.stock > 0 ? (
//                 <Badge className="bg-green-600 mt-2">In Stock</Badge>
//               ) : (
//                 <Badge className="bg-red-600 mt-2">Out of Stock</Badge>
//               )}
//             </CardContent>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }


"use client";

import { useEffect, useState } from "react";
import api from "../lib/api";
import { Card, CardContent } from "../components/ui/card";
import { Badge } from "../components/ui/badge";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {
    api.get("/product").then((res) => {
      setProducts(res.data);
      setFiltered(res.data);
    });
  }, []);

  // ⭐ APPLY FILTERS
  useEffect(() => {
    let data = [...products];

    // SEARCH
    if (search.trim() !== "") {
      data = data.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // CATEGORY
    if (category) {
      data = data.filter((p) => p.categoryId == category);
    }

    // SORT
    if (sort === "low") {
      data = data.sort((a, b) => a.price - b.price);
    }
    if (sort === "high") {
      data = data.sort((a, b) => b.price - a.price);
    }

    setFiltered(data);
  }, [search, category, sort, products]);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      {/* ⭐ Search + Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Search products..."
          className="border px-3 py-2 rounded w-60"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Category dropdown */}
        <select
          className="border px-3 py-2 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All Categories</option>
          <option value="1">Sports</option>
          <option value="2">Casual</option>
          <option value="3">Formal</option>
        </select>

        {/* Sort dropdown */}
        <select
          className="border px-3 py-2 rounded"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="low">Price: Low → High</option>
          <option value="high">Price: High → Low</option>
        </select>
      </div>

      {/* ⭐ Products Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <Card
            key={p.id}
            className="cursor-pointer hover:shadow-lg transition"
            onClick={() => (window.location.href = `/product/${p.id}`)}
          >
            <CardContent className="p-4">
              <img
                src={`http://localhost:3005/${p.imageUrl}`}
                className="h-40 w-full object-cover rounded"
              />
              <h2 className="font-semibold mt-2">{p.name}</h2>
              <p className="text-sm text-gray-600">₹{p.price}</p>

              {p.stock > 0 ? (
                <Badge className="bg-green-600 mt-2">In Stock</Badge>
              ) : (
                <Badge className="bg-red-600 mt-2">Out of Stock</Badge>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
