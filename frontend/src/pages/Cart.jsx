import React from "react";
import Title from "../components/Title";
import { useContext } from "react";
import { shopDataContext } from "../context/ShopContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { ImBin } from "react-icons/im";
import CartTotal from "../components/CartTotal";

function Cart() {
  const { products, currency, cartItem, updateQuantity } =
    useContext(shopDataContext);
  const [cartData, setCartData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const tempData = [];
    // Loop through cartItem instead of cartData
    for (const productId in cartItem) {
      for (const size in cartItem[productId]) {
        if (cartItem[productId][size] > 0) {
          tempData.push({
            _id: productId,
            size: size,
            quantity: cartItem[productId][size],
          });
        }
      }
    }
    setCartData(tempData);
  }, [cartItem]); // Only depend on cartItem

  return (
    <div className="w-[99vw] min-h-[100vh] p-[20px] overflow-hidden bg-gradient-to-l from-[#141414] to-[#0c2025]">
      <div className="h-[8%] w-[100%] text-center mt-[80px]">
        <Title text1={"YOUR"} text2={" CART"} />
      </div>
      <div className="w-[100%] h-[92%] flex flex-wrap gap-[20px]">
        {cartData.length > 0 ? (
          cartData.map((item, index) => {
            const productData = products.find(
              (product) => product._id === item._id
            );
            // Add null check for productData
            if (!productData) return null;

            return (
              <div key={index} className="w-[100%] h-[10%] border-t border-b">
                <div className="w-[100%] h-[80%] flex items-start gap-6 bg-[#51808048] py-[10px] px-[20px] rounded-2xl relative">
                  <img
                    className="w-[100px] h-[100px] rounded-md"
                    src={productData.image1}
                    alt=""
                  />
                  <div className="flex items-start justify-center flex-col gap-[10px] ">
                    <p className="md:text-[25px] text-[20px] text-[#f3f9fc]">
                      {productData.name}
                    </p>
                    <div className="flex items-center gap-[20px]">
                      <p className="text-[20px] text-[#aaf4e7]">
                        {currency} {productData.price}
                      </p>
                      <p className="w-[40px] h-[40px] text-[16px] text-white bg-[#518080b4] rounded-md mt-[5px] flex items-center justify-center border-[1px] border-[#9ff9f9] ">
                        {item.size}
                      </p>
                    </div>
                  </div>
                  <input
                    type="number"
                    name=""
                    id=""
                    min={1}
                    defaultValue={item.quantity}
                    className="md:max-w-20 max-w-10 md:px-2 md:py-2 py-[5px] px-[10px] text-white text-[18px] font-semibold bg-[#518080b4] absolute md:top-[40%] top-[46%] left-[75%] md:left-[50%] border-[1px] border-[#9ff9f9] rounded-md"
                    onChange={(e) =>
                      e.target.value === "" || e.target.value === "0"
                        ? null
                        : updateQuantity(
                            item._id,
                            item.size,
                            Number(e.target.value)
                          )
                    }
                  />
                  <ImBin
                    className="text-[#9ff9f9] w-[25px] h-[25px] absolute top-[50%] md:top-[40%] md:right-[5%] right-1"
                    onClick={() => updateQuantity(item._id, item.size, 0)}
                  />
                </div>
              </div>
            );
          })
        ) : (
          <div className="w-full text-center text-white text-xl mt-10">
            Your cart is empty
          </div>
        )}
      </div>
      <div className="flex justify-center items-end my-20">
        <div className="w-full sm:w-[450px]">
          <CartTotal />
          <button className="text-[18px] hover:bg-slate-500 cursor-pointer bg-[#51808048] py-[10px] px-[50px] rounded-2xl text-white  flex items-center justify-center gap-[20px] border-[1px] border-[#80808049] ml-[30px] mt-[20px]" onClick={()=>{
            if(cartData.length>0){
                navigate("/placeOrder")
            }else{
                console.log("Cart is empty")
                alert("Cart is empty")
            }
          }}>
                Proceed to CheckOut
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
