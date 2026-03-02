import {
  Check,
  CreditCard,
  Shield,
  ShoppingCart,
  X,
  Trash2,
  Plus,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import book from "../assets/image.png";
import { ArrowLeft } from "lucide-react";
import {
  isValidPhoneNumber,
  parsePhoneNumberFromString,
} from "libphonenumber-js";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);

  const [isProcessing, setIsProcessing] = useState(false);
  const [loading, setloading] = useState(false);
  const [currency, setCurrency] = useState("INR");
  const [symbol, setSymbol] = useState("₹");
  const [country, setCountry] = useState("India");

  const [countryCodes, setCountryCodes] = useState([]);
  const [selectedCountryCode, setSelectedCountryCode] = useState("+91");

  const [discountPercent, setDiscountPercent] = useState(0);
  const [availableCoupons, setAvailableCoupons] = useState([]);
  const [selectedCoupon, setSelectedCoupon] = useState(null);

  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedCountryId, setSelectedCountryId] = useState("");
  const [selectedStateId, setSelectedStateId] = useState("");

  // 🆕 UPSELL STATE
  const [similarProducts, setSimilarProducts] = useState([]);
  const [showUpsell, setShowUpsell] = useState(false);
  const [pendingCheckout, setPendingCheckout] = useState(false);

  // 🔄 UPDATED: Multi-currency pricing for main consultation product
  const [pricing, setPricing] = useState({
    course: { actual: 79000, discount: 25000 },
  });

  const [cartItems, setCartItems] = useState([
    {
      id: "consultation",
      product_id: "consultation",
      code: "consultation",
      name: "Book 1-On-1 Consultation",
      price: 25000,
      actual: 79000,
      quantity: 1,
      product_type: "consultation",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    city_id: "",
    state: "",
    pincode: "",
    country: "India",
  });

  // 🔄 UPDATED: Centralized price selection logic
  const getProductPrice = (product, type = "ebook") => {
    const key = `${type}_discount_${currency.toLowerCase()}`;
    const value = product[key];
    return value !== null && value !== undefined ? Number(value) : 0;
  };

  const getProductActualPrice = (product, type = "ebook") => {
    const key = `${type}_${currency.toLowerCase()}`;
    const value = product[key];
    return value !== null && value !== undefined ? Number(value) : 0;
  };

  const getBookPrice = (product, type = "ebook", discounted = true) => {
    const key = `${type}_${
      discounted ? "discount_" : ""
    }${currency.toLowerCase()}`;
    const value = product[key];
    return value !== null && value !== undefined ? Number(value) : 0;
  };

  // Fetch location
  useEffect(() => {
    const fetchLocation = async () => {
      try {
        const res = await fetch("https://ipapi.co/json/");
        const data = await res.json();
        const ipCountryName = data.country_name?.trim() || "Other";

        let updatedCurrency = "USD";
        let updatedSymbol = "$";
        let updatedCountryCode = "+1";
        let updatedPricing = {};

        if (ipCountryName === "India") {
          updatedCurrency = "INR";
          updatedSymbol = "₹";
          updatedCountryCode = "+91";
          updatedPricing = {
            course: { actual: 79000, discount: 25000 },
          };
        } else if (
          ipCountryName === "United Arab Emirates" ||
          ipCountryName === "UAE" ||
          ipCountryName === "Dubai"
        ) {
          updatedCurrency = "AED";
          updatedSymbol = "د.إ";
          updatedCountryCode = "+971";
          updatedPricing = {
            course: {
              actual: Math.round(79000 / 22.6),
              discount: Math.round(25000 / 22.6),
            },
          };
        } else {
          updatedCurrency = "USD";
          updatedSymbol = "$";
          updatedCountryCode = "+1";
          updatedPricing = {
            course: {
              actual: Math.round(79000 / 83),
              discount: Math.round(25000 / 83),
            },
          };
        }

        setCountry(ipCountryName);
        setCurrency(updatedCurrency);
        setSymbol(updatedSymbol);
        setSelectedCountryCode(updatedCountryCode);
        setPricing(updatedPricing);
        setFormData((prev) => ({ ...prev, country: ipCountryName }));
      } catch (error) {
        setCountry("Other");
        setCurrency("USD");
        setSymbol("$");
        setPricing({
          course: {
            actual: Math.round(79000 / 83),
            discount: Math.round(25000 / 83),
          },
        });
      }
    };

    const fetchCountryCodes = async () => {
      try {
        const res = await fetch(
          "https://drmamatajain.valleyhoster.com/api/getCountryCode"
        );
        const data = await res.json();
        setCountryCodes(data);
      } catch (error) {
        console.error("Failed to load country codes", error);
      }
    };

    const fetchCoupons = async () => {
      try {
        const res = await fetch(
          "https://drmamatajain.valleyhoster.com/api/getCoupons"
        );
        const data = await res.json();
        if (data.status) {
          setAvailableCoupons(data.data);
        }
      } catch (error) {
        console.error("Error loading coupons", error);
      }
    };

    const fetchCountries = async () => {
      try {
        const res = await fetch(
          "https://drmamatajain.valleyhoster.com/api/locations?type=country"
        );
        const data = await res.json();
        if (data.status) {
          setCountries(data.data);
          const india = data.data.find((c) => c.name === "India");
          if (india) {
            setSelectedCountryId(india.id);
            loadStates(india.id);
          }
        }
      } catch (err) {
        console.error("Country load error", err);
      }
    };

    // 🆕 FETCH SIMILAR PRODUCTS FOR UPSELL
    const fetchSimilarProducts = async () => {
      try {
        const res = await fetch(
          "https://drmamatajain.valleyhoster.com/api/upskilling",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code: "consultation" }),
          }
        );

        const data = await res.json();
        console.log("Similar Products:", data);
        if (data.status) {
          setSimilarProducts(data.similar_products);
        }
      } catch (err) {
        console.error("Failed to load similar products", err);
      }
    };

    fetchCountries();
    fetchCoupons();
    fetchCountryCodes();
    fetchLocation();
    fetchSimilarProducts();
  }, []);

  const loadStates = async (countryId) => {
    try {
      const res = await fetch(
        `https://drmamatajain.valleyhoster.com/api/locations?type=state&country_id=${countryId}`
      );
      const data = await res.json();
      if (data.status) {
        setStates(data.data);
      }
    } catch (err) {
      console.error("State load error", err);
    }
  };

  const loadCities = async (stateId) => {
    try {
      const res = await fetch(
        `https://drmamatajain.valleyhoster.com/api/locations?type=city&state_id=${stateId}`
      );
      const data = await res.json();
      if (data.status) {
        setCities(data.data);
      }
    } catch (err) {
      console.error("City load error", err);
    }
  };

  // 🔄 UPDATED: Update cart when pricing or currency changes
  useEffect(() => {
    setCartItems((prev) =>
      prev.map((item) => {
        if (item.code === "consultation") {
          return {
            ...item,
            price: pricing.course?.discount || 25000,
            actual: pricing.course?.actual || 79000,
          };
        }
        return item;
      })
    );
  }, [pricing]);

  // 🆕 UPSELL EFFECT - Auto hide if extras added
  useEffect(() => {
    const hasExtras = cartItems.some(
      (i) => i.code !== "consultation" && i.quantity > 0
    );
    if (hasExtras && showUpsell) {
      setShowUpsell(false);
      sessionStorage.setItem("upsellShown", "true");
    }
  }, [cartItems, showUpsell]);

  // 🔄 UPDATED: ADD PRODUCT TO CART with proper currency handling
  const increaseQty = (product, type = null) => {
    const id = type ? `${product.code}-${type}` : product.code;

    setCartItems((prev) => {
      const exists = prev.find((i) => i.id === id);

      if (exists) {
        return prev.map((i) =>
          i.id === id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }

      if (product.product_type === "consultancy") {
        // For consultancy products: hardcopy = 1 hour, ebook = half hour
        const sessionType = type === "hardcopy" ? "1 Hour Session" : "Half Hour Session";
        const price = product.upsell_price ?? getBookPrice(product, type, true);
        const actual = product.upsell_actual ?? getBookPrice(product, type, false);
        
        return [
          ...prev,
          {
            id,
            product_id: product.id,
            name: `${product.name} (${sessionType})`,
            type,
            code: product.code,
            image: product.image
              ? `https://pluto.1xl.com/storage/app/public/funnels/${product.image}`
              : book,
            quantity: 1,
            price: isNaN(price) ? 0 : price,
            actual: isNaN(actual) ? 0 : actual,
            product_type: "consultancy",
          },
        ];
      }

      if (product.product_type === "book") {
        const price = product.upsell_price ?? getBookPrice(product, type, true);
        const actual = product.upsell_actual ?? getBookPrice(product, type, false);
        
        return [
          ...prev,
          {
            id,
            product_id: product.id,
            name: `${product.name} (${
              type === "ebook" ? "e-Book" : "hardcopy"
            })`,
            type,
            code: product.code,
            image: product.image
              ? `https://pluto.1xl.com/storage/app/public/funnels/${product.image}`
              : book,
            quantity: 1,
            price: isNaN(price) ? 0 : price,
            actual: isNaN(actual) ? 0 : actual,
            product_type: "book",
          },
        ];
      }

      if (product.product_type === "course") {
        const price = product.upsell_price ?? getBookPrice(product, type, true);
        const actual = product.upsell_actual ?? getBookPrice(product, type, false);
        
        return [
          ...prev,
          {
            id,
            product_id: product.id,
            name: product.name,
            code: product.code,
            quantity: 1,
            price: isNaN(price) ? 0 : price,
            actual: isNaN(actual) ? 0 : actual,
            product_type: "course",
          },
        ];
      }

      return prev;
    });
  };

  const decreaseQty = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeItem = (id) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id && item.code === "consultation") {
            return { ...item, quantity: 0 };
          }
          return item;
        })
        .filter((item) => !(item.id === id && item.code !== "consultation"))
    );
  };

  // 🔄 UPDATED: Safe price calculation with NaN prevention
  const getTotalPrice = () => {
    let totalActual = 0;
    let totalDiscounted = 0;

    cartItems.forEach((item) => {
      if (item.quantity > 0) {
        const itemActual = Number(item.actual) || 0;
        const itemPrice = Number(item.price) || 0;
        
        totalActual += itemActual * item.quantity;
        totalDiscounted += itemPrice * item.quantity;
      }
    });

    if (discountPercent > 0) {
      totalDiscounted -= (totalDiscounted * discountPercent) / 100;
    }

    // Prevent NaN
    totalActual = isNaN(totalActual) ? 0 : totalActual;
    totalDiscounted = isNaN(totalDiscounted) ? 0 : totalDiscounted;

    return { totalActual, totalDiscounted };
  };

  const { totalActual, totalDiscounted } = getTotalPrice();

  const applyCouponToPrice = () => {
    if (!selectedCoupon) {
      alert("Please select a coupon to apply.");
      return;
    }

    if (discountPercent > 0) {
      alert("A coupon is already applied. Remove it before applying another.");
      return;
    }

    setDiscountPercent(Number(selectedCoupon.discount_value));
    alert(`Coupon Applied! You saved ${selectedCoupon.discount_value}%`);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🆕 DISMISS UPSELL
  const dismissUpsell = () => {
    setShowUpsell(false);
    sessionStorage.setItem("upsellShown", "true");

    if (pendingCheckout) {
      setPendingCheckout(false);
      handleProceedPayment();
    }
  };

  // 🔄 UPDATED: ADD UPSELL PRODUCT WITH 50% DISCOUNT (safe null handling)
  const addUpsellProduct = (product, type) => {
    let discountedPrice, originalPrice;
    
    if (product.product_type === "consultancy") {
      // For consultancy: Use fixed pricing based on type
      if (type === "hardcopy") {
        // 1 Hour Session
        if (currency === "INR") {
          discountedPrice = 15000;
          originalPrice = 79000;
        } else if (currency === "AED") {
          discountedPrice = Math.round(15000 / 22.6);
          originalPrice = Math.round(79000 / 22.6);
        } else {
          discountedPrice = Math.round(15000 / 83);
          originalPrice = Math.round(79000 / 83);
        }
      } else {
        // Half Hour Session
        if (currency === "INR") {
          discountedPrice = 10000;
          originalPrice = 79000;
        } else if (currency === "AED") {
          discountedPrice = Math.round(10000 / 22.6);
          originalPrice = Math.round(79000 / 22.6);
        } else {
          discountedPrice = Math.round(10000 / 83);
          originalPrice = Math.round(79000 / 83);
        }
      }
    } else {
      // For books: Use 50% discount from API prices
      originalPrice = getBookPrice(product, type, true);
      discountedPrice = originalPrice ? originalPrice / 2 : 0;
    }

    increaseQty(
      {
        ...product,
        upsell_price: discountedPrice,
        upsell_actual: originalPrice,
      },
      type
    );

    setShowUpsell(false);
    sessionStorage.setItem("upsellShown", "true");

    if (pendingCheckout) {
      setPendingCheckout(false);
      setTimeout(() => handleProceedPayment(), 100);
    }
  };

  const handleProceedPayment = async () => {
    // 🆕 CHECK IF UPSELL SHOULD BE SHOWN
    const hasExtras = cartItems.some(
      (i) => i.code !== "consultation" && i.quantity > 0
    );

    const upsellAlreadyShown = sessionStorage.getItem("upsellShown") === "true";

    if (
      !hasExtras &&
      similarProducts.length > 0 &&
      !showUpsell &&
      !pendingCheckout &&
      !upsellAlreadyShown
    ) {
      setPendingCheckout(true);
      setShowUpsell(true);
      return;
    }

    const totalAmountToPay = getTotalPrice();
    const cartProducts = cartItems.filter((i) => i.quantity > 0);
    const book_code = cartProducts.map((i) => i.code);
    const items = cartProducts.map((i) => ({
      name: i.name,
      quantity: i.quantity,
    }));

    // Validation
    if (!formData.name.trim()) return alert("Please Enter Full Name");
    if (!formData.phone.trim()) return alert("Please Enter Contact Number");
    if (!formData.email.trim()) return alert("Please Enter Email ID");
    if (!formData.address.trim()) return alert("Please Enter Full Address");
    if (!formData.country.trim()) return alert("Please Enter Country");
    if (!formData.state.trim()) return alert("Please Enter State");
    if (!formData.city.trim()) return alert("Please Enter City");
    if (!formData.pincode.trim()) return alert("Please Enter Postal Code");

    const fullNumber = selectedCountryCode + formData.phone;
    const phoneObj = parsePhoneNumberFromString(fullNumber);
    if (!phoneObj || !phoneObj.isValid())
      return alert(
        "Please enter a valid Contact number for your selected country."
      );

    if (!/^[a-zA-Z ]+$/.test(formData.name))
      return alert("Enter A Valid Name (Letters Only)");

    if (
      !formData.email.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/)
    )
      return alert("Enter A Valid Email");

    if (!/^[a-zA-Z\s]+$/.test(formData.city.trim()))
      return alert("City Should Only Contain Letters.");

    if (!/^[a-zA-Z\s]+$/.test(formData.state.trim()))
      return alert("State Should Only Contain Letters.");

    setIsProcessing(true);

    try {
      const paymentRes = await fetch(
        "https://drmamatajain.valleyhoster.com/api/createPayment_t2",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            mobile: formData.phone,
            email: formData.email,
            address: formData.address,
            city: formData.city,
            state: formData.state,
            pincode: formData.pincode,
            phone_code: selectedCountryCode,
            coupon_code:
              discountPercent > 0 ? selectedCoupon?.coupon_code : null,
            country,
            form_country: formData.country,
            book_type: "consultation",
            book_code,
            items,
            book_name: "1 on 1 consultation with mamata jain",
            book_link:
              "https://drive.google.com/drive/folders/1DBla0u6dl3uXbX6KJ11UA5sUtc7fCjiB",
            book_amount: totalAmountToPay.totalDiscounted.toString(),
            currency,
            form_currency: null,
            reference: "landing Page 1",
          }),
        }
      );

      const data = await paymentRes.json();
      console.log("📦 Payment API Response:", data);

      if (!data.success) {
        alert("Payment initiation failed!");
        setIsProcessing(false);
        return;
      }

      if (data.gateway === "razorpay") {
        const fullPhone =
          selectedCountryCode.replace("+", "") + formData.phone;
        const options = {
          key: data.key,
          amount: data.amount,
          currency: data.currency,
          name: "1-On-1 Consultation",
          description: "Consultation Booking",
          order_id: data.order_id,
          handler: async function (response) {
            setloading(true);
            try {
              const verifyRes = await fetch(
                "https://drmamatajain.valleyhoster.com/api/verifyPayment_t2",
                {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature: response.razorpay_signature,
                    gateway: "razorpay",
                    book_code: "consultation",
                  }),
                }
              );

              const verifyData = await verifyRes.json();
              if (verifyData.success) {
                if (selectedCoupon) {
                  await fetch(
                    "https://drmamatajain.valleyhoster.com/api/applyCoupon",
                    {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      body: JSON.stringify({
                        coupon_code: selectedCoupon.coupon_code,
                        email: formData.email,
                        mobile: fullPhone,
                      }),
                    }
                  );
                }
                navigate("/success?gateway=razorpay");
              } else alert("⚠️ Payment verification failed!");
            } finally {
              setloading(false);
            }
          },
          prefill: {
            name: data.name,
            email: data.email,
            contact: fullPhone,
          },
          theme: { color: "#7B4BB6" },
        };

        const rzp = new window.Razorpay(options);
        rzp.open();
      } else if (data.gateway === "stripe") {
        const stripe = window.Stripe(data.key);
        const result = await stripe.redirectToCheckout({
          sessionId: data.session_id,
        });

        if (selectedCoupon) {
          await fetch(
            "https://drmamatajain.valleyhoster.com/api/applyCoupon",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                coupon_code: selectedCoupon.coupon_code,
                email: formData.email,
                mobile: formData.phone,
              }),
            }
          );
        }

        if (result.error)
          alert("Stripe Payment Failed: " + result.error.message);
      }
    } catch (err) {
      alert(err.message);
      console.log(err);
    } finally {
      setIsProcessing(false);
    }
  };

  // Load Payment SDKs
  useEffect(() => {
    if (!window.Razorpay) {
      const razorpayScript = document.createElement("script");
      razorpayScript.src = "https://checkout.razorpay.com/v1/checkout.js";
      document.body.appendChild(razorpayScript);
    }

    if (!window.Stripe) {
      const stripeScript = document.createElement("script");
      stripeScript.src = "https://js.stripe.com/v3/";
      document.body.appendChild(stripeScript);
    }
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center cursor-pointer gap-2 text-gray-700 hover:text-gray-900 text-sm"
          >
            <ArrowLeft size={18} /> Back
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - 2/3 */}
          <div className="lg:col-span-2">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">
              Your Order
            </h1>

            {/* Product Card */}
            <div className="space-y-6 mb-12">
              <div className="border border-gray-200 rounded-lg p-6 bg-white">
                <div className="flex gap-6">
                  <img
                    src={book}
                    alt="1-On-1 Consultation"
                    className="w-24 h-32 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">
                      Book 1-On-1 Consultation
                    </h3>
                    <p className="text-gray-500 text-sm mt-1">
                      with Dr. Mamata Jain
                    </p>
                    <p className="text-gray-600 text-sm mt-3">
                      Transform Your Vision Into Impact With A Personalized
                      Strategy Session
                    </p>
                    <div className="mt-4 flex items-center gap-4">
                      <span className="text-2xl font-bold text-gray-900">
                        {symbol}
                        {Number(pricing.course.discount).toLocaleString()}
                      </span>
                      <span className="text-lg text-gray-500 line-through">
                        {symbol}
                        {Number(pricing.course.actual).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Coupons Section */}
            {availableCoupons.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Available Coupons
                </h2>
                <div className="space-y-3">
                  {availableCoupons.map((coupon) => (
                    <button
                      key={coupon.id}
                      onClick={() => {
                        if (discountPercent > 0) {
                          alert(
                            "You already applied a coupon. Remove it before selecting another."
                          );
                          return;
                        }
                        setSelectedCoupon(coupon);
                      }}
                      className={`w-full flex justify-between items-center px-6 py-4 rounded-lg border transition ${
                        selectedCoupon?.coupon_code === coupon.coupon_code
                          ? "border-blue-600 bg-blue-50"
                          : "border-gray-300 bg-white hover:border-gray-400"
                      }`}
                    >
                      <div className="text-left">
                        <p className="font-semibold text-gray-900">
                          {coupon.coupon_name}
                        </p>
                        <p className="text-sm text-gray-600">
                          Save {coupon.discount_value}%
                        </p>
                      </div>
                      <span
                        className={`font-semibold ${
                          selectedCoupon?.coupon_code === coupon.coupon_code
                            ? "text-blue-600"
                            : "text-gray-600"
                        }`}
                      >
                        {selectedCoupon?.coupon_code === coupon.coupon_code
                          ? "Selected"
                          : "Select"}
                      </span>
                    </button>
                  ))}

                  {selectedCoupon && discountPercent === 0 && (
                    <button
                      onClick={applyCouponToPrice}
                      className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                      Apply Coupon
                    </button>
                  )}

                  {discountPercent > 0 && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <p className="text-green-800 font-medium mb-2">
                        ✓ Coupon Applied! {discountPercent}% discount included
                      </p>
                      <button
                        onClick={() => {
                          setDiscountPercent(0);
                          setSelectedCoupon(null);
                          alert("Coupon removed!");
                        }}
                        className="text-sm text-red-600 hover:text-red-700 font-medium"
                      >
                        Remove Coupon
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Customer Details */}
            <div id="customer-details">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Customer Details
              </h2>
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Full Name*
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter Full Name"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Phone Number*
                    </label>
                    <div className="flex gap-2">
                      <select
                        value={selectedCountryCode}
                        onChange={(e) => setSelectedCountryCode(e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-2 bg-white"
                      >
                        {countryCodes.map((c) => (
                          <option key={c.iso} value={`+${c.phonecode}`}>
                            +{c.phonecode}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter Phone Number"
                        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Email ID*
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter Email ID"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      ZIP / Postal Code*
                    </label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      placeholder="Enter Postal Code"
                      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-900 mb-2">
                    Address*
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter Your Address"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      Country*
                    </label>
                    <select
                      value={selectedCountryId}
                      onChange={(e) => {
                        const id = e.target.value;
                        setSelectedCountryId(id);
                        const sel = countries.find(
                          (c) => String(c.id) === String(id)
                        );
                        setFormData((prev) => ({
                          ...prev,
                          country: sel?.name || "",
                        }));
                        loadStates(id);
                      }}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white"
                    >
                      <option value="">Select Country</option>
                      {countries.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      State*
                    </label>
                    <select
                      value={selectedStateId}
                      onChange={(e) => {
                        const id = e.target.value;
                        setSelectedStateId(id);
                        const sel = states.find(
                          (s) => String(s.id) === String(id)
                        );
                        setFormData((prev) => ({
                          ...prev,
                          state: sel?.name || "",
                        }));
                        loadCities(id);
                      }}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white"
                    >
                      <option value="">Select State</option>
                      {states.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-900 mb-2">
                      City*
                    </label>
                    <select
                      value={formData.city_id || ""}
                      onChange={(e) => {
                        const id = e.target.value;
                        const sel = cities.find(
                          (c) => String(c.id) === String(id)
                        );
                        setFormData((prev) => ({
                          ...prev,
                          city: sel?.name || "",
                          city_id: id,
                        }));
                      }}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white"
                    >
                      <option value="">Select City</option>
                      {cities.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg p-6 sticky top-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Order Summary
              </h2>

              {/* Items */}
              <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
                {cartItems
                  .filter((item) => item.quantity > 0)
                  .map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between text-sm text-gray-700"
                    >
                      <div className="flex items-center gap-3">
                        <span>{item.name}</span>
                        {item.code !== "consultation" && (
                          <button
                            onClick={() => removeItem(item.id)}
                            className="flex items-center gap-1 text-red-500 hover:text-red-700 text-xs"
                            aria-label={`Remove ${item.name}`}
                          >
                            <Trash2 size={14} />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>
                      <span className="font-medium">
                        {symbol}
                        {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
              </div>

              {/* Discount */}
              {discountPercent > 0 && (
                <div className="flex justify-between mb-4 text-sm text-green-600">
                  <span>Coupon Discount ({discountPercent}%)</span>
                  <span className="font-medium">
                    -{symbol}
                    {(
                      (pricing.course.discount * discountPercent) /
                      100
                    ).toLocaleString()}
                  </span>
                </div>
              )}

              {/* Shipping */}
              {cartItems.some(
                (i) => i.type === "hardcopy" && i.quantity > 0
              ) && (
                <div className="flex justify-between mb-4 text-sm">
                  <span className="text-gray-700">Shipping</span>
                  <span className="font-medium text-green-600">FREE</span>
                </div>
              )}

              {/* Total */}
              <div className="flex justify-between mb-6 text-lg font-bold border-t border-gray-200 pt-4">
                <span>Total</span>
                <div className="text-right">
                  <span>
                    {symbol}
                    {Number(totalDiscounted).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleProceedPayment}
                disabled={isProcessing}
                className="w-full bg-gray-900 mx-auto justify-center text-white py-3 cursor-pointer rounded-lg font-semibold hover:bg-gray-800 transition disabled:opacity-50"
              >
                {isProcessing ? "Processing..." : "Complete Purchase"}
              </button>

              <p className="text-xs text-gray-500 text-center mt-3">
                🔒 Secure checkout
              </p>
            </div>
          </div>
        </div>

        {/* 🆕 YOU MAY ALSO LIKE SECTION */}
        {similarProducts.length > 0 && (
  <div className="mt-16">
    <h2 className="text-3xl font-bold text-gray-900 mb-8">
      You May Also Like
    </h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {similarProducts.map((product) => {
        const hardId = `${product.code}-hardcopy`;
        const ebookId = `${product.code}-ebook`;
        const hardItem = cartItems.find((i) => i.id === hardId);
        const ebookItem = cartItems.find((i) => i.id === ebookId);

        const hardcopyPrice = getProductPrice(product, "hardcopy");
        const ebookPrice = getProductPrice(product, "ebook");
        const hardcopyActual = getProductActualPrice(product, "hardcopy");
        const ebookActual = getProductActualPrice(product, "ebook");

        return (
          <div
            key={product.id}
            className="border border-gray-200 rounded-lg p-4 bg-white"
          >
            <img
              src={
                product.image
                  ? `https://pluto.1xl.com/storage/app/public/funnels/${product.image}`
                  : book
              }
              alt={product.name}
              className="w-full h-64 object-cover rounded-lg mb-4"
            />
            <h3 className="font-bold text-gray-900 mb-2">
              {product.name}
            </h3>
            <p className="text-sm text-gray-500 mb-3">
              by Dr. Mamata Jain
            </p>

            {/* Hardcopy controls */}
            {hardItem ? (
              <div className="flex items-center gap-2 mb-2">
                <button
                  onClick={() => decreaseQty(hardId)}
                  className="px-3 py-1 border rounded"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-3">{hardItem.quantity}</span>
                <button
                  onClick={() => increaseQty(product, "hardcopy")}
                  className="px-3 py-1 border rounded"
                  aria-label="Increase quantity"
                >
                  +
                </button>
                <button
                  onClick={() => removeItem(hardId)}
                  className="ml-3 text-red-500 text-sm"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div className="mb-2">
                {hardcopyPrice > 0 ? (
                  <>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg font-bold text-gray-500 line-through">
                        {symbol}{hardcopyActual?.toLocaleString()}
                      </span>
                      <span className="text-lg font-bold text-gray-900">
                        {symbol}{hardcopyPrice?.toLocaleString()}
                      </span>
                    </div>
                    <button
                      onClick={() => increaseQty(product, "hardcopy")}
                      className="w-full border border-gray-300 text-gray-900 py-2 rounded-lg font-semibold hover:bg-gray-50 transition"
                    >
                      Add Hardcopy
                    </button>
                  </>
                ) : (
                  <button
                    disabled
                    className="w-full border border-gray-300 text-gray-400 py-2 rounded-lg font-semibold cursor-not-allowed"
                  >
                    Hardcopy Unavailable
                  </button>
                )}
              </div>
            )}

            {/* Ebook controls */}
            {ebookItem ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => decreaseQty(ebookId)}
                  className="px-3 py-1 border rounded"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-3">{ebookItem.quantity}</span>
                <button
                  onClick={() => increaseQty(product, "ebook")}
                  className="px-3 py-1 border rounded"
                  aria-label="Increase quantity"
                >
                  +
                </button>
                <button
                  onClick={() => removeItem(ebookId)}
                  className="ml-3 text-red-500 text-sm"
                >
                  Remove
                </button>
              </div>
            ) : (
              <div>
                {ebookPrice > 0 ? (
                  <>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg font-bold text-gray-500 line-through">
                        {symbol}{ebookActual?.toLocaleString()}
                      </span>
                      <span className="text-lg font-bold text-gray-900">
                        {symbol}{ebookPrice?.toLocaleString()}
                      </span>
                    </div>
                    <button
                      onClick={() => increaseQty(product, "ebook")}
                      className="w-full border border-gray-300 text-gray-900 py-2 rounded-lg font-semibold hover:bg-gray-50 transition"
                    >
                      Add Digital
                    </button>
                  </>
                ) : (
                  <button
                    disabled
                    className="w-full border border-gray-300 text-gray-400 py-2 rounded-lg font-semibold cursor-not-allowed"
                  >
                    Digital Unavailable
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  </div>
)}
      </div>

      {/* 🆕 UPSELL POPUP - 50% OFF */}
      {showUpsell && similarProducts.length > 0 && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-5xl w-full p-8 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={dismissUpsell}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
              aria-label="Close upsell"
            >
              <X size={24} />
            </button>

            <h3 className="text-3xl font-bold text-gray-900 mb-2">
              Wait! Exclusive Offer Just for You
            </h3>
            <p className="text-gray-600 mb-6">
              Get any of these bestsellers at{" "}
              <span className="font-bold text-red-600">50% off</span> before you
              checkout.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {similarProducts.map((product) => {
                // For consultancy products, use hardcopy fields for 1 hour and ebook fields for half hour
                const oneHourPrice = getProductPrice(product, "hardcopy");
                const halfHourPrice = getProductPrice(product, "ebook");
                const oneHourActual = getProductActualPrice(product, "hardcopy");
                const halfHourActual = getProductActualPrice(product, "ebook");
                
                // Calculate upsell pricing
                let oneHourUpsell, halfHourUpsell, oneHourOriginal, halfHourOriginal;
                
                if (product.product_type === "consultancy") {
                  // For consultancy: Use fixed pricing based on currency
                  if (currency === "INR") {
                    oneHourUpsell = 15000;
                    halfHourUpsell = 10000;
                    oneHourOriginal = 79000;
                    halfHourOriginal = 79000;
                  } else if (currency === "AED") {
                    oneHourUpsell = Math.round(15000 / 22.6);
                    halfHourUpsell = Math.round(10000 / 22.6);
                    oneHourOriginal = Math.round(79000 / 22.6);
                    halfHourOriginal = Math.round(79000 / 22.6);
                  } else {
                    oneHourUpsell = Math.round(15000 / 83);
                    halfHourUpsell = Math.round(10000 / 83);
                    oneHourOriginal = Math.round(79000 / 83);
                    halfHourOriginal = Math.round(79000 / 83);
                  }
                } else {
                  // For books: Use 50% discount from API prices
                  oneHourUpsell = oneHourPrice ? (oneHourPrice / 2) : 0;
                  halfHourUpsell = halfHourPrice ? (halfHourPrice / 2) : 0;
                  oneHourOriginal = oneHourActual;
                  halfHourOriginal = halfHourActual;
                }

                return (
                  <div
                    key={product.id}
                    className="border border-gray-200 rounded-lg p-4 bg-white hover:shadow-lg transition"
                  >
                    <img
                      src={
                        product.image
                          ? `https://pluto.1xl.com/storage/app/public/funnels/${product.image}`
                          : book
                      }
                      alt={product.name}
                      className="w-full h-56 object-cover rounded-lg mb-4"
                    />
                    <h4 className="font-bold text-gray-900 mb-1 line-clamp-2">
                      {product.name}
                    </h4>
                    <p className="text-sm text-gray-500 mb-4">
                      by Dr. Mamata Jain
                    </p>

                    {/* 1 Hour Option (using hardcopy fields) */}
                    {(product.product_type === "consultancy" || oneHourPrice > 0) && (
                      <div className="mb-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">
                          {product.product_type === "consultancy" ? "1 Hour Session" : "Hardcopy"}
                        </p>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-lg font-bold line-through text-gray-400">
                            {symbol}
                            {oneHourOriginal.toLocaleString()}
                          </span>
                          <span className="text-lg font-bold text-red-600">
                            {symbol}
                            {oneHourUpsell.toLocaleString()}
                          </span>
                        </div>
                        <button
                          onClick={() => addUpsellProduct(product, "hardcopy")}
                          className="w-full cursor-pointer bg-gray-900 text-white py-2 rounded-lg font-semibold hover:bg-gray-800 transition text-sm"
                        >
                          {product.product_type === "consultancy" ? "Book 1 Hour" : "Add Hardcopy"}
                        </button>
                      </div>
                    )}

                    {/* Half Hour Option (using ebook fields) */}
                    {(product.product_type === "consultancy" || halfHourPrice > 0) && (
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 mb-1">
                          {product.product_type === "consultancy" ? "Half Hour Session" : "Digital (E-Book)"}
                        </p>
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-lg font-bold line-through text-gray-400">
                            {symbol}
                            {halfHourOriginal.toLocaleString()}
                          </span>
                          <span className="text-lg font-bold text-red-600">
                            {symbol}
                            {halfHourUpsell.toLocaleString()}
                          </span>
                        </div>
                        <button
                          onClick={() => addUpsellProduct(product, "ebook")}
                          className="w-full cursor-pointer bg-gray-900 text-white py-2 rounded-lg font-semibold hover:bg-gray-800 transition text-sm"
                        >
                          {product.product_type === "consultancy" ? "Book Half Hour" : "Add Digital"}
                        </button>
                      </div>
                    )}

                    {/* If both prices are 0 for non-consultancy */}
                    {product.product_type !== "consultancy" && oneHourPrice === 0 && halfHourPrice === 0 && (
                      <p className="text-sm text-gray-500 text-center py-4">
                        Currently unavailable
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="text-center border-t pt-6">
              <button
                onClick={dismissUpsell}
                className="text-sm text-gray-600 cursor-pointer hover:text-gray-900 underline font-medium"
              >
                No thanks, I'll skip this offer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Contact Button */}
      
      <a  href="mailto:mamata@DrMamataJain.com"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 bg-[#5B3EA8] text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-2 hover:bg-[#472f85] transition-all text-sm"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8" />
          <path d="M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        Contact Support
      </a>

      {/* Loading Modal */}
      {loading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg">
            <div className="w-12 h-12 border-4 border-gray-300 mx-auto justify-center border-t-gray-900 rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-900 font-medium">
              Processing your payment...
            </p>
          </div>
        </div>
      )}
    </div>
  );
}