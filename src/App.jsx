
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Consultation from './page/Consultation'
import PrivacyPolicy from './page/PrivacyPolicy'
import TermsAndConditions from './page/TermsAndConditions'
import ReturnPolicy from './page/ReturnPolicy'
import CheckoutPage from './page/Checkout'
// import CheckoutPage from './page/CheckoutOld'

import CookiePolicy from './page/CookiePolicy'
import PaymentPolicy from './page/PaymentPolicy'
import ShippingPolicy from './page/ShippingPolicy'
import RecentPurchasePopup from './RecentPurchasePopup'
import CenterOfferPopup from './CenterOffPopup'
import SuccessPage from './page/SuccessPage'
// import CenterOfferPopup from './Ce'
function App() {


  return (
    <>
      <Routes>
        <Route path='/consultation/' element={
          <>
          <RecentPurchasePopup />
          <CenterOfferPopup />
          <Consultation/>
          </>}/>
        <Route path='/consultation/checkout' element={<CheckoutPage/>}/>
        <Route path='/consultation/privacy-policy' element={<PrivacyPolicy/>}/>
            <Route path='/success' element={<SuccessPage/>}/>

        <Route path='/consultation/terms' element={<TermsAndConditions/>}/>
        <Route path='/consultation/return-policy' element={<ReturnPolicy/>}/>
        <Route path='/consultation/shipping-policy' element={<ShippingPolicy/>}/>
        <Route path='/consultation/cookie-policy' element={<CookiePolicy/>}/>
        <Route path='/consultation/payment-policy' element={<PaymentPolicy/>}/>
        
      </Routes>
    </>
  )
}

export default App
