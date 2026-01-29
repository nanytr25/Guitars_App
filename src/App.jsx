import Header from "./components/Header"
import Guitar from "./components/Guitar"
import Footer from "./components/Footer"
import { db } from "./data/Guitarras"
import { useEffect, useState } from "react"

function App() {

  const cartStorage = localStorage.getItem('cart')
  const initialCart = cartStorage? JSON.parse(cartStorage): []

  const [guitars, setGuitars] = useState(db)
  const [cart, setCart] = useState(initialCart)

  const addGuitar = (guitar) => {
    console.log('Recibe guitar', guitar.nombre)
    const idExist = cart.findIndex(g => g.id === guitar.id)
    if(idExist === -1){
      const newCart = [...cart]
      newCart.push({
        ...guitar,
        cantidad: 1
      })
      setCart(newCart)
    } else {
      const newCart = [...cart]
      newCart[idExist].cantidad++
      setCart(newCart)
    }
  }

  const addOne = (id) => {
    const idxGuitar = cart.findIndex(g => g.id === id)
    const newCart = [...cart]
    if(newCart[idxGuitar].cantidad < 10)
      newCart[idxGuitar].cantidad++
    setCart(newCart)
  }

  const lessOne = (id) => {
    const idxGuitar = cart.findIndex(g => g.id === id)
    const newCart = [...cart]
    if(newCart[idxGuitar].cantidad > 1)
      newCart[idxGuitar].cantidad--
    setCart(newCart)
  }

  const removeGuitar = (id) => {
    const newCart = cart.filter(g => g.id !== id)
    setCart(newCart)
  }

  const clearCart = () => {
    setCart([])
  }

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])


  return (
    <>
      <Header 
      cart={ cart} 
      guitar={ guitars [3]}
      addGuitar={ addGuitar }
      addOne={ addOne }
      lessOne={ lessOne }
      removeGuitar={ removeGuitar } 
      clearCart={ clearCart }
    />

      <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
          {
            guitars.map(guitar => <Guitar 
                                    key={ guitar.id}
                                    guitar={ guitar}
                                    addGuitar={ addGuitar }
                                    />)
          }
        </div>
      </main>


      <Footer />
    </>
  )
}

export default App