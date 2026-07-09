import ProductCard from '../common/ProductCard'
import axios from 'axios'
import { useEffect,useState } from 'react'
import { ToastContainer } from 'react-toastify';
import 'sweetalert2/src/sweetalert2.scss'

export default function Home() {
  let [products, setProducts] = useState([])
  useEffect(() => {
    let ignore = false
    let getProducts = async () => {
      const response = await axios.get('https://dummyjson.com/products')
      if (!ignore) {
        setProducts(response.data.products)
        console.log(response.data.products)
      }
    }
    getProducts();
  }, [])

  return (
    <section className='py-5'>
      <h1 className="text-3xl text-center">Our Product</h1>
      <div className="max-w-[1320px] mx-auto grid grid-cols-4 gap-5 mt-5">
        {
          products.map((obj,index)=>{
            return (
              <ProductCard key={index} product={obj}/>
            )
          })
        }
      </div>
      <ToastContainer />
    </section>
  ) 
}