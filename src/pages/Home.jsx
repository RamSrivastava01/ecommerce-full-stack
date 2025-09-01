import React, { useState } from 'react'
import Navbar from '../features/navbar/navbar'
import ProductList from '../features/productList/components/ProductList'

function Home() {
   const [state, setState] = useState(null);

   return (
      <div>
         <Navbar>
            <ProductList></ProductList>
         </Navbar>
      </div>
   )
}

export default Home
