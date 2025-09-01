import React from 'react'
import { useParams } from 'react-router-dom'
import ProductDetails from '../features/productList/components/ProductDetails'
import Navbar from '../features/navbar/navbar'

function ProductDetailsPage() {
   const { id } = useParams()
   return (
      <div>
         <Navbar>
            <ProductDetails productId={id} />
         </Navbar>
      </div>
   )
}

export default ProductDetailsPage
