import axios from "axios";
import { useState } from "react";
import { useSelector } from "react-redux";

import { serverjsx } from "..";
import RenderRazorpay from "./RenderRazorpay";
import { selectKeys } from "../features/User/UserSlice";
import { selectOrderStatus} from "../features/Order/OrderSlice";





export default function RazorPayTest() {
const [displayRazorpay, setDisplayRazorpay] = useState(false);
const [orderDetails, setOrderDetails] = useState({
  orderId: null,
  currency: null,
  amount: null,
 });
 const keys=useSelector(selectKeys)
 const orderByUser=useSelector(selectOrderStatus)
 console.log(orderByUser)
 console.log(keys)

const handleCreateOrder = async (amount, currency) => {
  const {data} = await axios.post(serverjsx + '/payment/create-payment-intent',
   {
    amount: orderByUser.totalAmount*100,
    id:orderByUser.id, //convert amount into lowest unit. here, Dollar->Cents
    currency,
    keyId: keys.key,
    KeySecret: keys.secretKey,
   }
  );
  // console.log(data)

  if(data && data.order_id){
    console.log("loop")
    setOrderDetails({
      orderId: data.order_id,
      currency: data.currency,
      amount: data.amount,
    });
    setDisplayRazorpay(true);
  };
}
console.log({displayRazorpay:displayRazorpay})
console.log({orderDetails:orderDetails})
return (
  <div>
    <button 
      onClick={() => handleCreateOrder(100, 'USD')}
    >Place Order
    </button>

  {displayRazorpay && (
  <RenderRazorpay
    amount={orderDetails.amount}
    currency={orderDetails.currency}
    orderId={orderDetails.orderId}
    keyId={ keys.key}
    keySecret={keys.secretKey}
    onShow={()=>{setDisplayRazorpay(false)}}
  />)
  }
  </div>
);
}

