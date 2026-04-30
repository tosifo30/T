import { useParams } from "react-router-dom";
import { ProductsArray } from "../component/Product";


const ProductDetails = () => {
  const { id } = useParams();
  const product = ProductsArray.find(p => p.id === parseInt(id));

  if (!product) return <h1 className="p-6">Product not found</h1>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <img src={product.image} className="w-full h-80 rounded-lg" />

      <h1 className="text-3xl font-bold mt-4">{product.name}</h1>
      <p className="text-xl text-gray-600">${product.price}</p>
      <p className="mt-3 text-gray-700">{product.description}</p>
    </div>
  );
};

export default ProductDetails;
