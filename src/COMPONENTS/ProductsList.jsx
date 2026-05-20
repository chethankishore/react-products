import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { useForm } from "react-hook-form";

function ProductsList() {
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const gotoProduct = (productObj) => {
    navigate("/product", { state: { product: productObj } });
  };

  const handleForm = (obj) => {
    let searchText = obj.category.toLowerCase();

    let newProducts = allProducts.filter((prodObj) =>
      String(prodObj[obj.filter]).toLowerCase().includes(searchText)
    );

    setProducts(newProducts);
    reset();
  };

  useEffect(() => {
    async function getProducts() {
      setLoading(true);

      try {
        let res = await fetch("https://fakestoreapi.com/products");

        if (res.status === 200) {
          let productsData = await res.json();

          setProducts(productsData);
          setAllProducts(productsData);
        } else {
          throw new Error("Failed to fetch products");
        }
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen bg-black">
        <p className="text-3xl font-bold text-orange-500 animate-pulse">
          Loading Products...
        </p>
      </div>
    );

  if (error !== null)
    return (
      <div className="flex justify-center items-center h-screen bg-black">
        <p className="text-2xl text-red-500">{error.message}</p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white px-6 md:px-12 py-10">
      
      {/* Heading */}
      <div className="text-center mb-14">
        <p className="text-orange-500 uppercase tracking-[6px] font-semibold mb-3">
          Explore Collection
        </p>

        <h1 className="text-5xl md:text-6xl font-black">
          Trending <span className="text-orange-500">Products</span>
        </h1>

        <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
          Discover premium products with stunning UI and smooth browsing
          experience.
        </p>
      </div>

      {/* Search Section */}
      <div className="flex justify-center mb-16">
        <form
          onSubmit={handleSubmit(handleForm)}
          className="bg-white/10 backdrop-blur-lg border border-white/10 p-5 rounded-3xl flex flex-col md:flex-row gap-5 shadow-2xl w-full max-w-4xl"
        >
          {/* Search Input */}
          <div className="flex-1">
            <input
              type="text"
              {...register("category", {
                required: true,
                minLength: 2,
              })}
              placeholder="Search products..."
              className="w-full bg-black/40 border border-gray-700 focus:border-orange-500 outline-none px-5 py-4 rounded-2xl text-white"
            />

            {errors.category?.type === "required" && (
              <p className="text-red-500 mt-2">Search field required</p>
            )}

            {errors.category?.type === "minLength" && (
              <p className="text-red-500 mt-2">
                Minimum 2 characters required
              </p>
            )}
          </div>

          {/* Filter */}
          <div>
            <select
              {...register("filter", { required: true })}
              className="bg-black/40 border border-gray-700 focus:border-orange-500 outline-none px-5 py-4 rounded-2xl text-white w-full"
            >
              <option value="title">Title</option>
              <option value="category">Category</option>
              <option value="price">Price</option>
            </select>

            {errors.filter?.type === "required" && (
              <p className="text-red-500 mt-2">
                Please select a filter
              </p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 transition-all duration-300 px-8 py-4 rounded-2xl font-bold hover:scale-105 shadow-lg"
          >
            Search
          </button>
        </form>
      </div>

      {/* Products Grid */}
      {products.length === 0 ? (
        <div className="text-center mt-20">
          <h2 className="text-4xl font-bold text-red-500">
            No Products Found
          </h2>

          <p className="text-gray-400 mt-4">
            Try searching with another keyword.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {products.map((productObj) => (
            <div
              key={productObj.id}
              onClick={() => gotoProduct(productObj)}
              className="group bg-white/10 backdrop-blur-lg border border-white/10 rounded-3xl p-6 cursor-pointer hover:border-orange-500 transition-all duration-500 hover:-translate-y-3 hover:shadow-orange-500/20 hover:shadow-2xl"
            >
              {/* Product Image */}
              <div className="bg-white rounded-2xl p-5 h-64 flex items-center justify-center overflow-hidden">
                <img
                  src={productObj.image}
                  alt=""
                  className="h-44 object-contain group-hover:scale-110 transition-all duration-500"
                />
              </div>

              {/* Product Details */}
              <div className="mt-6">
                <p className="text-gray-400 text-sm uppercase tracking-wider">
                  {productObj.category}
                </p>

                <h2 className="text-lg font-bold mt-2 line-clamp-2 min-h-[56px]">
                  {productObj.title}
                </h2>

                <div className="flex justify-between items-center mt-5">
                  <p className="text-2xl font-black text-orange-500">
                    ${productObj.price}
                  </p>

                  <button className="bg-orange-500 hover:bg-orange-600 transition-all duration-300 px-4 py-2 rounded-xl text-sm font-semibold">
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductsList;