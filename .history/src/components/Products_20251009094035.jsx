import React, { useState } from 'react';


const Products = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [addMore,setAddMore]=useState("")


const addItem=()=>{
const newItem={
  id:`a-${addMore}`,
  name:addMore,
  category:"bottom",
}
const newAddMore=[...addMore,newItem]
setAddMore(newAddMore)
}

  const products = [
    {
      id: 'P101',
      name: 'Flare Fit Tropical Skirt',
      category: 'Bottomwear',
      price: '₹1,200',
      stock: 'In Stock',
      visible: true,
      description: 'A breezy, tropical skirt perfect for summer.',
      images: ['skirt.jpg'],
    },
    {
      id: 'P102',
      name: 'Mode Blocking Tee',
      category: 'Topwear',
      price: '₹625',
      stock: 'Low Stock',
      visible: true,
      description: 'Color-blocked tee with minimalist design.',
      images: ['tee.jpg'],
    },
    {
      id: 'P103',
      name: 'Solid High Rise Co-Set',
      category: 'Sets',
      price: '₹3,200',
      stock: 'Out of Stock',
      visible: false,
      description: 'Elegant co-set with high-rise fit and solid tone.',
      images: ['coset.jpg'],
    },
    {
      id: 'P104',
      name: 'Multi Pocket Street Cargos',
      category: 'Bottomwear',
      price: '₹1,800',
      stock: 'In Stock',
      visible: true,
      description: 'Utility-style cargos with multiple pockets.',
      images: ['cargos.jpg'],
    },
    {
      id: 'P105',
      name: 'Smart Daily Wear Tee',
      category: 'Topwear',
      price: '₹700',
      stock: 'In Stock',
      visible: true,
      description: 'Soft cotton tee for everyday comfort.',
      images: ['dailytee.jpg'],
    },
  ];

  return (
    <div className="products-container">
      <h2>Products</h2>

      {/* Filters */}
      <div className="product-filters">
        <input type="text" placeholder="Search by name or ID" />
        <select>
          <option value="">All Categories</option>
          <option value="Topwear">Topwear</option>
          <option value="Bottomwear">Bottomwear</option>
          <option value="Sets">Sets</option>
        </select>
        <select>
          <option value="">Stock Status</option>
          <option value="In Stock">In Stock</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>
        <select>
          <option value="">Visibility</option>
          <option value="Visible">Visible</option>
          <option value="Hidden">Hidden</option>
        </select>
        <form onSubmit={addItem}>
        <input placeholder='Add items' type="text" value={addMore} onChange={(e)=>setAddMore(e.target.value)}></input>
        </form>
      </div>


      {/* Table */}
      <table className="product-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Category</th>
            <th>Price</th>
            <th>Stock</th>
            <th>Visibility</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>{product.price}</td>
              <td>{product.stock}</td>
              <td>{product.visible ? 'Visible' : 'Hidden'}</td>
              <td>
                <button onClick={() => setSelectedProduct(product)}>View</button>
                <button>Edit</button>
                <button>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Details */}
      {selectedProduct && (
        <div className="product-details">
          <h3>{selectedProduct.name}</h3>
          <p><strong>ID:</strong> {selectedProduct.id}</p>
          <p><strong>Category:</strong> {selectedProduct.category}</p>
          <p><strong>Price:</strong> {selectedProduct.price}</p>
          <p><strong>Stock:</strong> {selectedProduct.stock}</p>
          <p><strong>Visibility:</strong> {selectedProduct.visible ? 'Visible' : 'Hidden'}</p>
          <p><strong>Description:</strong> {selectedProduct.description}</p>
          <button>Update Info</button>
          <button>Toggle Visibility</button>
          <button onClick={() => setSelectedProduct(null)}>Close</button>
        </div>
      )}
    </div>
  );
};

export default Products;
