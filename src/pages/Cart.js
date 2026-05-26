import { useCart } from "../context/CardContext";
import { useTitle } from "../hooks/useTitle";
import { CartCard } from "../components";

export const Cart = () => {
  const {total, cartList} =useCart();
  useTitle("Cart");
  // console.log(cartList);
  
  // const products = [
  //   {id: 2, "name": "boat Rockerz 450", "price": 49, "image": "/assets/images/1002.png",},
  //   {id: 1, "name": "Sony Wh-Ch510 Bluetooth Wireless", "price": 179, "image": "/assets/images/1001.png",},  
  // ]

  return (
    <main>
      <section className="cart">
        <h1>Cart Items: {cartList.length} / ${total} </h1>
        { cartList.map((product) => (
          <CartCard key={product.id} product={product} />
        )) }        
      </section>
    </main>
  )
}
