import React, { useState, useEffect, useRef } from "react";
import {
   ShoppingCart,
   Search,
   Bell,
   ChevronLeft,
   Store,
   MapPin,
   Package,
   LayoutDashboard,
   MessageSquare,
   BarChart3,
   Settings,
   TrendingUp,
   Users,
   DollarSign,
   Box,
   AlertCircle,
   Plus,
   Pencil,
   X,
   Save,
   ArrowUpRight,
   ArrowDownRight,
   Eye,
   Shirt,
   Layers,
   ShoppingBag,
   Sticker,
   Type,
   Move,
   RotateCw,
   ZoomIn,
   Download,
   Trash2,
   CheckCircle,
   Smartphone,
   Facebook,
   Instagram,
   Twitter,
   Youtube,
   PenTool,
   Star,
   Image as ImageIcon,
   Share2,
   Heart,
   Truck,
   Shield,
   Minus,
   User,
   LogOut,
   FileText,
   HelpCircle,
   Coffee,
   Book,
   Clock,
   Map,
   Filter,
   BadgePercent,
   MoreHorizontal,
   Moon,
   Sun,
} from "lucide-react";
import { initializeApp } from "firebase/app";
import {
   getAuth,
   signInAnonymously,
   onAuthStateChanged,
   signInWithCustomToken,
} from "firebase/auth";
import {
   getFirestore,
   collection,
   addDoc,
   onSnapshot,
   doc,
   updateDoc,
   deleteDoc,
} from "firebase/firestore";

// --- KONFIGURASI FIREBASE ---
const getFirebaseConfig = () => {
   try {
      if (typeof __firebase_config !== "undefined") {
         return JSON.parse(__firebase_config);
      }
   } catch (e) {
      console.warn("Gagal parsing __firebase_config:", e);
   }

   console.warn("⚠️ Menggunakan Config Dummy. Database tidak akan terhubung.");
   return {
      apiKey: "AIzaSyDummyKeyForUIRenderingOnly",
      authDomain: "dummy-project.firebaseapp.com",
      projectId: "dummy-project",
      storageBucket: "dummy-project.appspot.com",
      messagingSenderId: "00000000000",
      appId: "1:00000000000:web:00000000000000",
   };
};

const firebaseConfig = getFirebaseConfig();
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== "undefined" ? __app_id : "default-app-id";

// --- DATA DUMMY ---
const SEED_PRODUCTS = [
   {
      id: "seed_1",
      name: "Oversized Tee - Heavyweight Cotton 24s",
      price: 125000,
      originalPrice: 159000,
      discount: 21,
      image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&q=80&w=500",
      rating: 4.9,
      sold: 1200,
      category: "Apparel",
      shop: { name: "InkKoe Official", city: "Jakarta Selatan" },
      tags: ["Terlaris"],
      description:
         "Kaos oversized dengan potongan modern yang nyaman dipakai seharian. Menggunakan bahan 100% Cotton Combed 24s yang tebal, menyerap keringat, dan tidak menerawang. Cocok untuk sablon manual maupun digital (DTF/DTG).",
      specs: [
         { label: "Bahan", value: "100% Cotton Combed 24s" },
         { label: "Gramasi", value: "175-185 gsm" },
         { label: "Fitting", value: "Oversized Cut" },
         { label: "Jahitan", value: "Overdeck 3 Jarum (Standar Distro)" },
         { label: "Unisex", value: "Ya (Pria & Wanita)" },
      ],
   },
   {
      id: "seed_2",
      name: "Artisan Mug - Matte Black Finish",
      price: 65000,
      originalPrice: 85000,
      discount: 23,
      image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&q=80&w=500",
      rating: 4.9,
      sold: 850,
      category: "Home",
      shop: { name: "Ceramic Studio", city: "Bandung" },
      tags: ["Grosir"],
      description:
         "Mug keramik premium dengan finishing matte (doff) yang elegan. Sangat cocok untuk kado, souvenir perusahaan, atau koleksi pribadi. Tahan panas dan aman untuk microwave.",
      specs: [
         { label: "Bahan", value: "Stoneware Ceramic" },
         { label: "Kapasitas", value: "350ml (11 oz)" },
         { label: "Finishing", value: "Matte Black (Luar), Glossy (Dalam)" },
         { label: "Dimensi", value: "Tinggi 9.5cm, Diameter 8cm" },
         { label: "Microwave Safe", value: "Ya" },
      ],
   },
   {
      id: "seed_3",
      name: "Canvas Tote Bag - Urban Series",
      price: 85000,
      originalPrice: 95000,
      discount: 10,
      image: "https://i.pinimg.com/736x/a6/c9/dd/a6c9dd5df20b167602ade1d59ab097e0.jpg",
      rating: 4.7,
      sold: 430,
      category: "Accessories",
      shop: { name: "InkKoe Official", city: "Jakarta Selatan" },
      tags: [],
      description:
         "Tote bag serbaguna dengan bahan kanvas twill tebal yang kuat menampung laptop hingga 14 inch. Dilengkapi dengan resleting penutup dan saku dalam untuk keamanan barang bawaan.",
      specs: [
         { label: "Bahan", value: "Canvas Twill Premium" },
         { label: "Ukuran", value: "35 x 40 cm" },
         { label: "Panjang Tali", value: "60 cm" },
         { label: "Penutup", value: "Resleting YKK" },
         { label: "Fitur", value: "Saku Dalam, Jahitan X pada tali" },
      ],
   },
   {
      id: "seed_4",
      name: "Signature Hoodie - Streetwear Cut",
      price: 285000,
      originalPrice: 350000,
      discount: 18,
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=500",
      rating: 4.8,
      sold: 210,
      category: "Apparel",
      shop: { name: "Street Style Co.", city: "Bandung" },
      tags: ["Preorder"],
      description:
         "Hoodie jumper dengan bahan Cotton Fleece tebal yang hangat namun tidak gerah. Potongan boxy fit memberikan kesan modern dan stylish. Dilengkapi saku kanguru di bagian depan.",
      specs: [
         { label: "Bahan", value: "Cotton Fleece 330 gsm" },
         { label: "Warna Tali", value: "Senada dengan hoodie" },
         { label: "Rib", value: "Karet Elastis Premium (Tangan & Pinggang)" },
         { label: "Hood", value: "Double Layer" },
         { label: "Style", value: "Boxy Fit" },
      ],
   },
   {
      id: "seed_5",
      name: "iPhone Silicon Case - Flower Pattern",
      price: 68000,
      originalPrice: 85000,
      discount: 20,
      image: "https://i.pinimg.com/736x/5f/74/79/5f7479484becb20f9b3b54945b64b41d.jpg",
      rating: 4.8,
      sold: 210,
      category: "Apparel",
      shop: { name: "Gadget Skin", city: "Surabaya" },
      tags: [],
      description:
         "Case silicon lembut dengan motif bunga yang dicetak menggunakan teknologi UV Printing tahan luntur.",
      specs: [
         { label: "Bahan", value: "Soft Silicon" },
         { label: "Tipe", value: "Full Cover" },
      ],
   },
   {
      id: "seed_6",
      name: "Custom Keychain Badge Premium",
      price: 15000,
      originalPrice: 20000,
      discount: 25,
      image: "https://i.pinimg.com/736x/d0/94/79/d09479fd8672aa4b0223b62ff199810a.jpg",
      rating: 4.8,
      sold: 210,
      category: "Apparel",
      shop: { name: "InkKoe Official", city: "Jakarta Selatan" },
      tags: ["Grosir"],
      description:
         "Gantungan kunci custom bentuk badge dengan finishing matte yang premium.",
      specs: [
         { label: "Bahan", value: "Plastik + Laminasi Doff" },
         { label: "Ukuran", value: "4.4 cm atau 5.8 cm" },
      ],
   },
];

// --- DATA ORDER DUMMY ---
const SEED_ORDERS = [
   {
      id: "ord_1",
      invoice: "INV/20240212/MPL/001",
      customer: "Budi Santoso",
      date: "12 Feb 2024",
      status: "new",
      items: [
         { name: "Oversized Tee", variant: "Hitam, XL", qty: 2, price: 125000 },
      ],
      total: 250000,
      courier: "JNE Regular",
   },
   {
      id: "ord_2",
      invoice: "INV/20240211/MPL/005",
      customer: "Siti Aminah",
      date: "11 Feb 2024",
      status: "ready",
      items: [
         { name: "Artisan Mug", variant: "Custom Foto", qty: 1, price: 65000 },
      ],
      total: 65000,
      courier: "SiCepat Halu",
   },
   {
      id: "ord_3",
      invoice: "INV/20240210/MPL/012",
      customer: "Rizky Billar",
      date: "10 Feb 2024",
      status: "shipping",
      items: [
         {
            name: "Signature Hoodie",
            variant: "Navy, L",
            qty: 1,
            price: 285000,
         },
      ],
      total: 285000,
      courier: "GoSend Instant",
   },
   {
      id: "ord_4",
      invoice: "INV/20240209/MPL/020",
      customer: "Dewi Persik",
      date: "09 Feb 2024",
      status: "done",
      items: [
         { name: "Canvas Tote Bag", variant: "Putih", qty: 3, price: 85000 },
      ],
      total: 255000,
      courier: "AnterAja",
   },
];

const STORES = [
   {
      id: 1,
      name: "InkKoe Pusat (Jakarta)",
      location: "Jakarta Selatan",
      rating: 4.9,
   },
   { id: 2, name: "InkKoe Bandung", location: "Bandung Wetan", rating: 4.8 },
   {
      id: 3,
      name: "Mitra Digital Surabaya",
      location: "Surabaya Pusat",
      rating: 4.7,
   },
   { id: 4, name: "Jogja Print Corner", location: "Yogyakarta", rating: 4.9 },
];

const PRODUCT_TYPES = [
   { id: "tshirt", name: "Kaos Cotton 24s", price: 125000 },
   { id: "hoodie", name: "Hoodie Jumper", price: 285000 },
   { id: "totebag", name: "Totebag Kanvas", price: 85000 },
   { id: "mug", name: "Mug Keramik", price: 45000 },
];

const formatRupiah = (number) =>
   new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
   }).format(number);

// --- SUB-COMPONENT: STATS CHART ---
const StatsChart = ({ isDarkMode }) => (
   <div
      className={`rounded-xl shadow-sm border p-6 ${
         isDarkMode
            ? "bg-slate-800 border-slate-700"
            : "bg-white border-slate-200"
      }`}
   >
      <div className="flex justify-between items-center mb-6">
         <div>
            <h2
               className={`text-lg font-bold mb-1 ${
                  isDarkMode ? "text-white" : "text-slate-900"
               }`}
            >
               Statistik tokomu minggu ini
            </h2>
            <p
               className={`text-xs ${
                  isDarkMode ? "text-slate-400" : "text-slate-500"
               }`}
            >
               Update terakhir: Hari ini
            </p>
         </div>
         <button className="text-blue-600 text-sm font-bold">
            Lihat Detail
         </button>
      </div>

      <div
         className={`flex gap-8 mb-6 border-b pb-4 ${
            isDarkMode ? "border-slate-700" : "border-slate-100"
         }`}
      >
         <div>
            <div
               className={`text-xs mb-1 ${
                  isDarkMode ? "text-slate-400" : "text-slate-500"
               }`}
            >
               Pendapatan bersih
            </div>
            <div
               className={`text-xl font-bold ${
                  isDarkMode ? "text-white" : "text-slate-900"
               }`}
            >
               Rp24.320.000
            </div>
            <div className="text-xs font-bold text-green-600 mt-1 flex items-center gap-1">
               <ArrowUpRight size={12} /> 12% dari minggu lalu
            </div>
         </div>
         <div>
            <div
               className={`text-xs mb-1 ${
                  isDarkMode ? "text-slate-400" : "text-slate-500"
               }`}
            >
               Produk dilihat
            </div>
            <div
               className={`text-xl font-bold ${
                  isDarkMode ? "text-white" : "text-slate-900"
               }`}
            >
               2.341
            </div>
            <div className="text-xs font-bold text-green-600 mt-1 flex items-center gap-1">
               <ArrowUpRight size={12} /> 23%
            </div>
         </div>
         <div>
            <div
               className={`text-xs mb-1 ${
                  isDarkMode ? "text-slate-400" : "text-slate-500"
               }`}
            >
               Produk terjual
            </div>
            <div
               className={`text-xl font-bold ${
                  isDarkMode ? "text-white" : "text-slate-900"
               }`}
            >
               128
            </div>
            <div className="text-xs font-bold text-red-500 mt-1 flex items-center gap-1">
               <ArrowDownRight size={12} /> 8%
            </div>
         </div>
      </div>

      {/* FAKE CHART using CSS Grid & Flex */}
      <div className="h-64 w-full flex items-end gap-4 relative pl-8">
         <div
            className={`absolute left-0 top-0 bottom-0 flex flex-col justify-between text-[10px] py-2 ${
               isDarkMode ? "text-slate-500" : "text-slate-400"
            }`}
         >
            <span>30jt</span>
            <span>20jt</span>
            <span>10jt</span>
            <span>0</span>
         </div>
         <div
            className={`absolute inset-0 border-l border-b pointer-events-none ${
               isDarkMode ? "border-slate-700" : "border-slate-200"
            }`}
         >
            <div
               className={`border-t h-1/3 w-full absolute top-0 ${
                  isDarkMode ? "border-slate-800" : "border-slate-100"
               }`}
            ></div>
            <div
               className={`border-t h-1/3 w-full absolute top-1/3 ${
                  isDarkMode ? "border-slate-800" : "border-slate-100"
               }`}
            ></div>
            <div
               className={`border-t h-1/3 w-full absolute top-2/3 ${
                  isDarkMode ? "border-slate-800" : "border-slate-100"
               }`}
            ></div>
         </div>

         {[40, 65, 30, 85, 55, 45, 90].map((h, i) => (
            <div
               key={i}
               className="flex-1 flex flex-col items-center justify-end h-full z-10 group cursor-pointer"
            >
               <div
                  className={`w-full rounded-t-sm relative transition-all ${
                     isDarkMode
                        ? "bg-blue-900 hover:bg-blue-800"
                        : "bg-blue-100 hover:bg-blue-200"
                  }`}
                  style={{ height: `${h}%` }}
               >
                  <div
                     className={`absolute -top-8 left-1/2 -translate-x-1/2 text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap ${
                        isDarkMode
                           ? "bg-white text-slate-900"
                           : "bg-slate-900 text-white"
                     }`}
                  >
                     Rp {h * 350}.000
                  </div>
               </div>
               <span
                  className={`text-[10px] mt-2 ${
                     isDarkMode ? "text-slate-500" : "text-slate-400"
                  }`}
               >
                  {["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"][i]}
               </span>
            </div>
         ))}
      </div>
   </div>
);

function App() {
   const [user, setUser] = useState(null);
   const [products, setProducts] = useState(SEED_PRODUCTS);
   const [loading, setLoading] = useState(false);
   const [isDarkMode, setIsDarkMode] = useState(false); // STATE DARK MODE
   const [toast, setToast] = useState(null); // STATE TOAST

   // -- CART STATE --
   const [cartItems, setCartItems] = useState([]);
   const [isCartOpen, setIsCartOpen] = useState(false);

   const [activeBanner, setActiveBanner] = useState(0);
   const [view, setView] = useState("home"); // 'home', 'product_detail', 'custom_detail', 'market', 'cart'

   // State Market Dashboard
   const [marketTab, setMarketTab] = useState("home");
   const [orderStatusTab, setOrderStatusTab] = useState("all"); // State untuk tab status pesanan

   // State Product CRUD
   const [isProductModalOpen, setIsProductModalOpen] = useState(false);
   const [editingProduct, setEditingProduct] = useState(null);
   const [productForm, setProductForm] = useState({
      name: "",
      price: "",
      category: "Apparel",
      image: "",
   });

   // State Product Detail View
   const [selectedProductDetail, setSelectedProductDetail] = useState(null);

   // State Quick Form Home
   const [quickFormTab, setQuickFormTab] = useState("Kaos");
   const [quickFormColor, setQuickFormColor] = useState("Hitam");
   const [quickFormSize, setQuickFormSize] = useState("S");

   // State Editor
   const [editorSide, setEditorSide] = useState("front");
   const [selectedTool, setSelectedTool] = useState("settings");
   const [designLayers, setDesignLayers] = useState([]);
   const [activeLayerId, setActiveLayerId] = useState(null);
   const [baseColor, setBaseColor] = useState("#1e293b");
   const [selectedStoreId, setSelectedStoreId] = useState(STORES[0].id);
   const [selectedProductType, setSelectedProductType] = useState("tshirt");

   // State Profile Menu
   const [showProfileMenu, setShowProfileMenu] = useState(false);

   // --- LOCAL IMAGE UPLOAD STATE ---
   const [customImage, setCustomImage] = useState(null);
   const [imagePos, setImagePos] = useState({ x: 50, y: 30 }); // Center position
   const [imageScale, setImageScale] = useState(1);
   const [imageRotation, setImageRotation] = useState(0);
   const fileInputRef = useRef(null);

   // --- HELPER FUNCTION: Toast ---
   const showToast = (message, type = "success") => {
      setToast({ message, type });
      setTimeout(() => setToast(null), 3000);
   };

   // --- HELPER FUNCTION: Add to Cart ---
   const addToCart = (product, quantity = 1, variant = null) => {
      setCartItems((prev) => {
         const existingItem = prev.find(
            (item) =>
               item.id === product.id &&
               JSON.stringify(item.variant) === JSON.stringify(variant)
         );
         if (existingItem) {
            return prev.map((item) =>
               item.id === product.id &&
               JSON.stringify(item.variant) === JSON.stringify(variant)
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
            );
         } else {
            return [...prev, { ...product, quantity, variant }];
         }
      });
      // Show toast notification
      showToast("Produk berhasil masuk keranjang!");
   };

   const removeFromCart = (id) => {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
   };

   const updateCartQuantity = (id, change) => {
      setCartItems((prev) =>
         prev.map((item) => {
            if (item.id === id) {
               const newQty = Math.max(1, item.quantity + change);
               return { ...item, quantity: newQty };
            }
            return item;
         })
      );
   };

   const cartTotal = cartItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
   );

   const toggleTheme = () => {
      setIsDarkMode(!isDarkMode);
   };

   // --- FIREBASE INIT ---
   useEffect(() => {
      const initAuth = async () => {
         try {
            if (firebaseConfig.apiKey === "AIzaSyDummyKeyForUIRenderingOnly")
               return;
            if (
               typeof __initial_auth_token !== "undefined" &&
               __initial_auth_token
            )
               await signInWithCustomToken(auth, __initial_auth_token);
            else await signInAnonymously(auth);
         } catch (e) {
            console.error("Auth Error:", e);
         }
      };
      initAuth();
      try {
         return onAuthStateChanged(auth, setUser);
      } catch (e) {
         return () => {};
      }
   }, []);

   useEffect(() => {
      if (!user && firebaseConfig.apiKey === "AIzaSyDummyKeyForUIRenderingOnly")
         return;
      if (!user) return;

      try {
         const colRef = collection(
            db,
            "artifacts",
            appId,
            "public",
            "data",
            "products_v4"
         );
         const unsub = onSnapshot(colRef, async (snap) => {
            if (
               snap.empty &&
               firebaseConfig.apiKey !== "AIzaSyDummyKeyForUIRenderingOnly"
            ) {
               for (const p of SEED_PRODUCTS) {
                  const { id, ...data } = p;
                  await addDoc(colRef, data);
               }
            } else {
               setProducts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
               setLoading(false);
            }
         });
         return () => unsub();
      } catch (e) {
         console.log("Firestore Error:", e);
         setLoading(false);
      }
   }, [user]);

   // --- HANDLERS ---
   const handleProductClick = (product) => {
      setSelectedProductDetail(product);
      setView("product_detail");
      window.scrollTo(0, 0);
   };

   const handleQuickCustom = () => {
      setDesignLayers([]);
      setCustomImage(null);
      const typeMap = { Kaos: "tshirt", Hoodie: "hoodie", Totebag: "totebag" };
      if (typeMap[quickFormTab]) {
         setSelectedProductType(typeMap[quickFormTab]);
      }
      const colorMap = {
         Hitam: "#1e293b",
         Putih: "#ffffff",
         Navy: "#172554",
         Maroon: "#7f1d1d",
      };
      if (colorMap[quickFormColor]) {
         setBaseColor(colorMap[quickFormColor]);
      }
      setView("custom_detail");
   };

   const handleCustomFromDetail = (product) => {
      setDesignLayers([]);
      setCustomImage(null);
      let type = "tshirt";
      if (
         product.category === "Apparel" &&
         product.name.toLowerCase().includes("hoodie")
      )
         type = "hoodie";
      else if (
         product.category === "Accessories" &&
         product.name.toLowerCase().includes("bag")
      )
         type = "totebag";
      else if (
         product.category === "Home" &&
         product.name.toLowerCase().includes("mug")
      )
         type = "mug";

      setSelectedProductType(type);
      setBaseColor("#1e293b");
      setView("custom_detail");
   };

   const handleOpenProductModal = (product = null) => {
      if (product) {
         setEditingProduct(product);
         setProductForm({
            name: product.name,
            price: product.price,
            category: product.category,
            image: product.image,
         });
      } else {
         setEditingProduct(null);
         setProductForm({
            name: "",
            price: "",
            category: "Apparel",
            image: "",
         });
      }
      setIsProductModalOpen(true);
   };

   const handleSaveProduct = async () => {
      if (!productForm.name || !productForm.price)
         return alert("Nama dan Harga wajib diisi");
      const imageToUse =
         productForm.image ||
         "https://images.unsplash.com/photo-1529720317453-c8da503f2051?auto=format&fit=crop&q=80&w=500";
      const payload = {
         ...productForm,
         price: Number(productForm.price),
         image: imageToUse,
         rating: 5.0,
         description: "Produk berkualitas tinggi dari InkKoe Studio.",
         specs: [{ label: "Kondisi", value: "Baru" }],
      };

      try {
         if (firebaseConfig.apiKey === "AIzaSyDummyKeyForUIRenderingOnly") {
            if (editingProduct) {
               setProducts((prev) =>
                  prev.map((p) =>
                     p.id === editingProduct.id ? { ...p, ...payload } : p
                  )
               );
            } else {
               setProducts((prev) => [
                  ...prev,
                  { id: `local_${Date.now()}`, ...payload },
               ]);
            }
         } else {
            const colRef = collection(
               db,
               "artifacts",
               appId,
               "public",
               "data",
               "products_v4"
            );
            if (editingProduct) {
               await updateDoc(
                  doc(
                     db,
                     "artifacts",
                     appId,
                     "public",
                     "data",
                     "products_v4",
                     editingProduct.id
                  ),
                  payload
               );
            } else {
               await addDoc(colRef, payload);
            }
         }
         setIsProductModalOpen(false);
      } catch (e) {
         console.error("Error saving product:", e);
         alert("Gagal menyimpan produk.");
      }
   };

   const handleDeleteProduct = async (id) => {
      if (!confirm("Yakin ingin menghapus produk ini?")) return;
      try {
         if (firebaseConfig.apiKey === "AIzaSyDummyKeyForUIRenderingOnly") {
            setProducts((prev) => prev.filter((p) => p.id !== id));
         } else {
            await deleteDoc(
               doc(db, "artifacts", appId, "public", "data", "products_v4", id)
            );
         }
      } catch (e) {
         console.error("Error deleting product:", e);
      }
   };

   // --- LOCAL IMAGE HANDLERS ---
   const handleImageUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
         const reader = new FileReader();
         reader.onload = (event) => {
            // Create a new image layer
            const newLayer = {
               id: Date.now(),
               type: "image",
               content: event.target.result,
               x: 50,
               y: 30,
               scale: 1,
               rotation: 0,
               color: "#ffffff",
               font: "Inter",
            };
            setDesignLayers((prev) => [...prev, newLayer]);
            setActiveLayerId(newLayer.id);
         };
         reader.readAsDataURL(file);
      }
   };

   const triggerFileInput = () => {
      if (fileInputRef.current) {
         fileInputRef.current.click();
      }
   };

   // --- EDITOR HELPERS ---
   const addLayer = (type, content) => {
      const newLayer = {
         id: Date.now(),
         type,
         content,
         x: 50,
         y: 40,
         scale: 1,
         rotation: 0,
         color: "#ffffff",
         font: "Inter",
      };
      setDesignLayers([...designLayers, newLayer]);
      setActiveLayerId(newLayer.id);
   };
   const updateLayer = (prop, value) => {
      if (!activeLayerId) return;
      setDesignLayers((l) =>
         l.map((x) => (x.id === activeLayerId ? { ...x, [prop]: value } : x))
      );
   };
   const removeLayer = () => {
      setDesignLayers((l) => l.filter((x) => x.id !== activeLayerId));
      setActiveLayerId(null);
   };
   const activeLayer = designLayers.find((l) => l.id === activeLayerId);
   const currentProduct = PRODUCT_TYPES.find(
      (p) => p.id === selectedProductType
   );
   const currentStore = STORES.find((s) => s.id === parseInt(selectedStoreId));

   const renderMockup = () => {
      if (selectedProductType === "hoodie") {
         return (
            <svg
               viewBox="0 0 500 600"
               className="w-full h-full drop-shadow-2xl"
               fill="currentColor"
            >
               <path d="M150,80 L200,100 L300,100 L350,80 L460,120 L440,550 L60,550 L40,120 Z" />
               <path
                  d="M180,80 Q250,0 320,80"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="20"
               />
               <path
                  d="M150,400 L350,400 L350,500 L150,500 Z"
                  fill="rgba(0,0,0,0.1)"
               />
            </svg>
         );
      } else if (selectedProductType === "totebag") {
         return (
            <svg
               viewBox="0 0 500 600"
               className="w-full h-full drop-shadow-2xl"
               fill="currentColor"
            >
               <path d="M150,200 L350,200 L350,500 L150,500 Z" />
               <path
                  d="M200,200 Q200,100 250,100 Q300,100 300,200"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="15"
               />
            </svg>
         );
      } else if (selectedProductType === "mug") {
         return (
            <svg
               viewBox="0 0 500 600"
               className="w-full h-full drop-shadow-2xl"
               fill="currentColor"
            >
               <path d="M150,150 L350,150 L330,450 L170,450 Z" />
               <path
                  d="M340,200 Q420,200 420,300 Q420,400 335,400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="25"
               />
            </svg>
         );
      }
      return (
         <svg
            viewBox="0 0 500 600"
            className="w-full h-full drop-shadow-2xl"
            fill="currentColor"
         >
            <path d="M150,50 L200,80 L300,80 L350,50 L450,100 L430,200 L390,180 L390,550 L110,550 L110,180 L70,200 L50,100 Z" />
         </svg>
      );
   };

   // --- BANNER SLIDER ---
   const banners = [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1600",
      "https://images.unsplash.com/photo-1529720317453-c8da503f2051?auto=format&fit=crop&q=80&w=1600",
      "https://images.unsplash.com/photo-1503341455253-b2e72333dbdb?auto=format&fit=crop&q=80&w=1600",
      "https://images.unsplash.com/photo-1572021335469-31706a17aaef?auto=format&fit=crop&q=80&w=1600",
   ];

   useEffect(() => {
      const i = setInterval(
         () => setActiveBanner((p) => (p + 1) % banners.length),
         12000
      );
      return () => clearInterval(i);
   }, []);

   return (
      <div
         className={`min-h-screen font-sans ${
            isDarkMode
               ? "bg-slate-950 text-slate-100 selection:bg-blue-600"
               : "bg-slate-50 text-slate-900 selection:bg-pink-500"
         } selection:text-white transition-colors duration-300`}
      >
         <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700;800;900&family=Permanent+Marker&family=Roboto+Mono&display=swap');
        body { font-family: 'Inter', sans-serif; }
        .font-marker { font-family: 'Permanent Marker', cursive; }
        .font-mono { font-family: 'Roboto Mono', monospace; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .input-range { -webkit-appearance: none; height: 4px; border-radius: 5px; background: #e2e8f0; outline: none; }
        .input-range::-webkit-slider-thumb { -webkit-appearance: none; width: 16px; height: 16px; border-radius: 50%; background: #0f172a; cursor: pointer; transition: transform .1s; }
        .input-range::-webkit-slider-thumb:hover { transform: scale(1.2); }
      `}</style>

         {/* --- HEADER --- */}
         <header
            className={`sticky top-0 z-50 backdrop-blur-md border-b shadow-sm transition-colors duration-300 ${
               isDarkMode
                  ? "bg-slate-900/90 border-slate-800"
                  : "bg-white/95 border-slate-100"
            }`}
         >
            <div
               className={`${
                  view === "market"
                     ? "max-w-[1880px] mx-auto px-4"
                     : "max-w-[1880px] mx-auto px-4"
               } h-20 flex items-center justify-between gap-4 md:gap-8`}
            >
               <div
                  className="flex items-center gap-2 cursor-pointer min-w-max"
                  onClick={() => setView("home")}
               >
                  <div className="relative">
                     <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-lg blur opacity-75"></div>
                     <div
                        className={`relative w-10 h-10 flex items-center justify-center rounded-lg font-black text-xl ${
                           isDarkMode
                              ? "bg-slate-950 text-white"
                              : "bg-slate-900 text-white"
                        }`}
                     >
                        I
                     </div>
                  </div>
                  <div className="hidden md:block">
                     <span
                        className={`text-2xl font-black tracking-tighter ${
                           isDarkMode ? "text-white" : "text-slate-900"
                        }`}
                     >
                        InkKoe
                        <span className="font-light text-slate-400">
                           Studio
                        </span>
                     </span>
                  </div>
               </div>

               <div className="flex-1 max-w-2xl hidden md:block">
                  {view !== "market" && (
                     <div className="relative group">
                        <div
                           className={`absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none ${
                              isDarkMode ? "text-slate-500" : "text-slate-400"
                           }`}
                        >
                           <Search size={18} />
                        </div>
                        <input
                           type="text"
                           placeholder="Cari produk POD..."
                           className={`w-full pl-12 pr-4 py-2.5 border-none rounded-full text-sm font-medium focus:ring-2 focus:ring-slate-900/10 transition-all ${
                              isDarkMode
                                 ? "bg-slate-800 text-white placeholder:text-slate-500 focus:bg-slate-800"
                                 : "bg-slate-100 focus:bg-white"
                           }`}
                        />
                     </div>
                  )}
                  {view === "market" && (
                     <div
                        className={`flex items-center gap-2 text-sm font-medium py-2 px-4 rounded-full w-max ${
                           isDarkMode
                              ? "bg-slate-800 text-slate-300"
                              : "bg-slate-100 text-slate-500"
                        }`}
                     >
                        <Store size={16} /> <span>Dashboard Penjual</span>
                     </div>
                  )}
               </div>

               <div
                  className={`flex items-center gap-2 md:gap-4 ${
                     isDarkMode ? "text-slate-300" : "text-slate-600"
                  }`}
               >
                  <button
                     onClick={() => setView("market")}
                     className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all ${
                        view === "market"
                           ? "bg-slate-900 text-white"
                           : isDarkMode
                           ? "hover:bg-slate-800"
                           : "hover:bg-slate-100"
                     }`}
                     title="Toko Saya"
                  >
                     <Store size={20} />
                     <span className="text-sm font-bold hidden lg:block">
                        Toko Saya
                     </span>
                  </button>
                  <div
                     className={`w-px h-6 hidden sm:block ${
                        isDarkMode ? "bg-slate-700" : "bg-slate-200"
                     }`}
                  ></div>

                  {/* CART BUTTON */}
                  <div
                     className={`p-2 rounded-full cursor-pointer relative ${
                        isDarkMode ? "hover:bg-slate-800" : "hover:bg-slate-100"
                     }`}
                     onClick={() => setView("cart")}
                  >
                     <ShoppingCart size={22} />
                     {cartItems.length > 0 && (
                        <span className="absolute top-0 right-0 w-4 h-4 bg-red-500 text-white text-[10px] font-bold flex items-center justify-center rounded-full">
                           {cartItems.length}
                        </span>
                     )}
                  </div>

                  <div
                     className={`p-2 rounded-full cursor-pointer hidden sm:block ${
                        isDarkMode ? "hover:bg-slate-800" : "hover:bg-slate-100"
                     }`}
                  >
                     <Bell size={22} />
                  </div>

                  {/* PROFILE MENU DROPDOWN */}
                  <div
                     className="relative"
                     onMouseEnter={() => setShowProfileMenu(true)}
                     onMouseLeave={() => setShowProfileMenu(false)}
                  >
                     <div
                        className={`flex items-center gap-2 cursor-pointer px-2 py-1 rounded-full border border-transparent transition-all ${
                           isDarkMode
                              ? "hover:bg-slate-800 hover:border-slate-700"
                              : "hover:bg-slate-50 hover:border-slate-200"
                        }`}
                     >
                        <div
                           className={`w-8 h-8 rounded-full overflow-hidden ${
                              isDarkMode ? "bg-slate-700" : "bg-slate-200"
                           }`}
                        >
                           <img
                              src="https://i.pinimg.com/originals/30/b2/a9/30b2a94abfe381ba372d078bedb7994a.gif"
                              alt="User"
                           />
                        </div>
                        <span
                           className={`text-sm font-bold hidden lg:block ${
                              isDarkMode ? "text-slate-200" : "text-slate-700"
                           }`}
                        >
                           Muzashi
                        </span>
                     </div>

                     {/* Dropdown Content */}
                     {showProfileMenu && (
                        <div className="absolute top-full right-0 pt-2 w-64 z-50">
                           <div
                              className={`rounded-xl shadow-xl border overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 ${
                                 isDarkMode
                                    ? "bg-slate-900 border-slate-700"
                                    : "bg-white border-slate-100"
                              }`}
                           >
                              <div
                                 className={`p-4 border-b ${
                                    isDarkMode
                                       ? "bg-slate-800 border-slate-700"
                                       : "bg-slate-50 border-slate-100"
                                 }`}
                              >
                                 <div className="flex items-center gap-3">
                                    <div
                                       className={`w-10 h-10 rounded-full border overflow-hidden ${
                                          isDarkMode
                                             ? "bg-slate-700 border-slate-600"
                                             : "bg-white border-slate-200"
                                       }`}
                                    >
                                       <img
                                          src="https://i.pinimg.com/originals/30/b2/a9/30b2a94abfe381ba372d078bedb7994a.gif"
                                          alt="User"
                                       />
                                    </div>
                                    <div>
                                       <h4
                                          className={`font-bold text-sm ${
                                             isDarkMode
                                                ? "text-white"
                                                : "text-slate-900"
                                          }`}
                                       >
                                          Muzashi Yukihime
                                       </h4>
                                       <span className="text-[10px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded-full font-bold">
                                          Gold Member
                                       </span>
                                       <span className="text-[10px] bg-blue-100 text-black-700 px-2 py-0.5 rounded-full font-bold">
                                          Marketer
                                       </span>
                                    </div>
                                 </div>
                              </div>
                              <div className="p-2">
                                 {/* Dark Mode Toggle Item */}
                                 <div
                                    onClick={toggleTheme}
                                    className={`p-2 rounded-lg cursor-pointer flex items-center justify-between text-sm font-medium mb-1 ${
                                       isDarkMode
                                          ? "hover:bg-slate-800 text-slate-300"
                                          : "hover:bg-slate-50 text-slate-600"
                                    }`}
                                 >
                                    <div className="flex items-center gap-3">
                                       {isDarkMode ? (
                                          <Moon size={16} />
                                       ) : (
                                          <Sun size={16} />
                                       )}
                                       <span>Mode Gelap</span>
                                    </div>
                                    <div
                                       className={`w-10 h-5 rounded-full relative transition-colors ${
                                          isDarkMode
                                             ? "bg-blue-600"
                                             : "bg-slate-300"
                                       }`}
                                    >
                                       <div
                                          className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${
                                             isDarkMode ? "left-6" : "left-1"
                                          }`}
                                       ></div>
                                    </div>
                                 </div>

                                 <div
                                    className={`p-2 rounded-lg cursor-pointer flex items-center gap-3 text-sm font-medium ${
                                       isDarkMode
                                          ? "hover:bg-slate-800 text-slate-300"
                                          : "hover:bg-slate-50 text-slate-600"
                                    }`}
                                 >
                                    <User size={16} /> Profil Saya
                                 </div>
                                 <div
                                    className={`p-2 rounded-lg cursor-pointer flex items-center gap-3 text-sm font-medium ${
                                       isDarkMode
                                          ? "hover:bg-slate-800 text-slate-300"
                                          : "hover:bg-slate-50 text-slate-600"
                                    }`}
                                 >
                                    <FileText size={16} /> Pesanan Saya
                                 </div>
                                 <div
                                    className={`p-2 rounded-lg cursor-pointer flex items-center gap-3 text-sm font-medium ${
                                       isDarkMode
                                          ? "hover:bg-slate-800 text-slate-300"
                                          : "hover:bg-slate-50 text-slate-600"
                                    }`}
                                 >
                                    <Heart size={16} /> Wishlist
                                 </div>
                                 <div
                                    className={`p-2 rounded-lg cursor-pointer flex items-center gap-3 text-sm font-medium ${
                                       isDarkMode
                                          ? "hover:bg-slate-800 text-slate-300"
                                          : "hover:bg-slate-50 text-slate-600"
                                    }`}
                                 >
                                    <Settings size={16} /> Pengaturan
                                 </div>

                                 <div
                                    className={`border-t mt-2 pt-2 ${
                                       isDarkMode
                                          ? "border-slate-700"
                                          : "border-slate-100"
                                    }`}
                                 >
                                    <div
                                       className={`p-2 rounded-lg cursor-pointer flex items-center gap-3 text-sm font-medium text-red-600 ${
                                          isDarkMode
                                             ? "hover:bg-slate-800"
                                             : "hover:bg-red-50"
                                       }`}
                                    >
                                       <LogOut size={16} /> Keluar
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     )}
                  </div>
               </div>
            </div>
         </header>

         {/* --- CONTENT --- */}
         {view === "home" ? (
            <main
               className={`max-w-[1400px] mx-auto px-4 py-8 min-h-[calc(100vh-80px)] ${
                  isDarkMode ? "bg-slate-950" : "bg-white"
               }`}
            >
               {/* Banner Slider */}
               <section className="relative w-full aspect-[21/9] md:aspect-[3/1] rounded-3xl overflow-hidden shadow-md group">
                  <div
                     className="flex w-full h-full transition-transform duration-1000 ease-in-out"
                     style={{
                        transform: `translateX(-${activeBanner * 100}%)`,
                     }}
                  >
                     {banners.map((src, i) => (
                        <div
                           key={i}
                           className="w-full h-full shrink-0 relative"
                        >
                           <img
                              src={src}
                              alt={`Banner ${i + 1}`}
                              className="w-full h-full object-cover"
                           />
                        </div>
                     ))}
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/40 to-transparent flex items-center p-8 md:p-16 pointer-events-none">
                     <div className="text-white max-w-xl pointer-events-auto">
                        <span className="bg-pink-500 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider mb-4 inline-block shadow-lg shadow-pink-500/30">
                           Promo Spesial
                        </span>
                        <h1 className="text-3xl md:text-5xl font-black mb-4 leading-tight">
                           Buat Brand-mu Sendiri.
                        </h1>
                        <p className="text-slate-200 mb-8 font-medium text-lg">
                           Platform POD dengan editor tercanggih dan kualitas
                           retail.
                        </p>
                        <button
                           onClick={() => {
                              setView("custom_detail");
                              setSelectedProductType("tshirt");
                              setBaseColor("#1e293b");
                           }}
                           className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold hover:bg-slate-200 transition-colors flex items-center gap-2 shadow-lg"
                        >
                           <PenTool size={18} /> Mulai Desain
                        </button>
                     </div>
                  </div>

                  {/* Dots */}
                  <div className="absolute bottom-6 right-8 flex gap-2 z-10">
                     {banners.map((_, i) => (
                        <div
                           key={i}
                           className={`w-2 h-2 rounded-full transition-all duration-300 ${
                              i === activeBanner
                                 ? "bg-white w-6"
                                 : "bg-white/50"
                           }`}
                        />
                     ))}
                  </div>
               </section>

               {/* Features Split */}
               <section className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-8">
                     <h2
                        className={`text-2xl font-bold mb-6 flex items-center gap-2 ${
                           isDarkMode ? "text-white" : "text-slate-900"
                        }`}
                     >
                        <Star className="fill-yellow-400 text-yellow-400" />{" "}
                        Pilihan Populer
                     </h2>
                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        {[
                           {
                              name: "T-Shirt",
                              icon: <Shirt size={32} />,
                              color: isDarkMode
                                 ? "bg-blue-900/30 text-blue-400"
                                 : "bg-blue-50 text-blue-600",
                           },
                           {
                              name: "Hoodie",
                              icon: <Layers size={32} />,
                              color: isDarkMode
                                 ? "bg-purple-900/30 text-purple-400"
                                 : "bg-purple-50 text-purple-600",
                           },
                           {
                              name: "Totebag",
                              icon: <ShoppingBag size={32} />,
                              color: isDarkMode
                                 ? "bg-orange-900/30 text-orange-400"
                                 : "bg-orange-50 text-orange-600",
                           },
                           {
                              name: "Sticker",
                              icon: <Sticker size={32} />,
                              color: isDarkMode
                                 ? "bg-pink-900/30 text-pink-400"
                                 : "bg-pink-50 text-pink-600",
                           },
                           {
                              name: "Mug",
                              icon: <Coffee size={32} />,
                              color: isDarkMode
                                 ? "bg-amber-900/30 text-amber-400"
                                 : "bg-amber-50 text-amber-600",
                           },
                           {
                              name: "Casing HP",
                              icon: <Smartphone size={32} />,
                              color: isDarkMode
                                 ? "bg-emerald-900/30 text-emerald-400"
                                 : "bg-emerald-50 text-emerald-600",
                           },
                           {
                              name: "Poster",
                              icon: <ImageIcon size={32} />,
                              color: isDarkMode
                                 ? "bg-cyan-900/30 text-cyan-400"
                                 : "bg-cyan-50 text-cyan-600",
                           },
                           {
                              name: "Notebook",
                              icon: <Book size={32} />,
                              color: isDarkMode
                                 ? "bg-rose-900/30 text-rose-400"
                                 : "bg-rose-50 text-rose-600",
                           },
                        ].map((item, idx) => (
                           <div
                              key={idx}
                              className={`border rounded-2xl p-6 flex flex-col items-center text-center cursor-pointer transition-all group ${
                                 isDarkMode
                                    ? "bg-slate-900 border-slate-800 hover:border-slate-600"
                                    : "bg-white border-slate-100 hover:border-slate-300 hover:shadow-xl hover:-translate-y-1"
                              }`}
                           >
                              <div
                                 className={`mb-4 p-4 rounded-full group-hover:scale-110 transition-transform ${item.color}`}
                              >
                                 {item.icon}
                              </div>
                              <h3
                                 className={`font-bold ${
                                    isDarkMode ? "text-white" : "text-slate-900"
                                 }`}
                              >
                                 {item.name}
                              </h3>
                           </div>
                        ))}
                     </div>
                  </div>

                  {/* Quick Custom Form */}
                  <div className="lg:col-span-4">
                     <div
                        className={`rounded-2xl p-8 shadow-lg h-full relative overflow-hidden border ${
                           isDarkMode
                              ? "bg-slate-900 border-slate-800"
                              : "bg-white border-slate-200"
                        }`}
                     >
                        <div
                           className={`absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl to-transparent rounded-bl-full -mr-10 -mt-10 ${
                              isDarkMode ? "from-blue-900/20" : "from-blue-50"
                           }`}
                        ></div>
                        <h2
                           className={`text-xl font-bold mb-6 relative z-10 ${
                              isDarkMode ? "text-white" : "text-slate-900"
                           }`}
                        >
                           Mulai Custom Cepat
                        </h2>
                        <div
                           className={`flex gap-2 mb-6 border-b pb-1 relative z-10 overflow-x-auto no-scrollbar ${
                              isDarkMode
                                 ? "border-slate-700"
                                 : "border-slate-100"
                           }`}
                        >
                           {["Kaos", "Hoodie", "Totebag"].map((tab) => (
                              <button
                                 key={tab}
                                 onClick={() => setQuickFormTab(tab)}
                                 className={`px-4 py-2 text-sm font-bold transition-colors border-b-2 whitespace-nowrap ${
                                    quickFormTab === tab
                                       ? "text-blue-600 border-blue-600"
                                       : isDarkMode
                                       ? "text-slate-500 hover:text-slate-300 border-transparent"
                                       : "text-slate-400 border-transparent hover:text-slate-600"
                                 }`}
                              >
                                 {tab}
                              </button>
                           ))}
                        </div>
                        <div className="space-y-5 relative z-10">
                           <div>
                              <label
                                 className={`text-xs font-bold uppercase mb-1 block ${
                                    isDarkMode
                                       ? "text-slate-400"
                                       : "text-slate-500"
                                 }`}
                              >
                                 Warna
                              </label>
                              <select
                                 value={quickFormColor}
                                 onChange={(e) =>
                                    setQuickFormColor(e.target.value)
                                 }
                                 className={`w-full rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 border ${
                                    isDarkMode
                                       ? "bg-slate-800 border-slate-700 text-white"
                                       : "bg-slate-50 border-slate-200"
                                 }`}
                              >
                                 {["Hitam", "Putih", "Navy", "Maroon"].map(
                                    (c) => (
                                       <option key={c}>{c}</option>
                                    )
                                 )}
                              </select>
                           </div>
                           <div>
                              <label
                                 className={`text-xs font-bold uppercase mb-1 block ${
                                    isDarkMode
                                       ? "text-slate-400"
                                       : "text-slate-500"
                                 }`}
                              >
                                 Ukuran
                              </label>
                              <select
                                 value={quickFormSize}
                                 onChange={(e) =>
                                    setQuickFormSize(e.target.value)
                                 }
                                 className={`w-full rounded-xl px-4 py-3 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-blue-500 border ${
                                    isDarkMode
                                       ? "bg-slate-800 border-slate-700 text-white"
                                       : "bg-slate-50 border-slate-200"
                                 }`}
                              >
                                 {["S", "M", "L", "XL", "XXL"].map((c) => (
                                    <option key={c}>{c}</option>
                                 ))}
                              </select>
                           </div>
                        </div>
                        <button
                           onClick={handleQuickCustom}
                           className="mt-8 w-full bg-slate-900 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                        >
                           <PenTool size={18} /> Custom Sekarang
                        </button>
                     </div>
                  </div>
               </section>

               {/* New Arrivals (UPDATED CARD DESIGN) */}
               <section className="mt-16">
                  <div className="flex items-end justify-between mb-8">
                     <h2
                        className={`text-2xl font-bold ${
                           isDarkMode ? "text-white" : "text-slate-900"
                        }`}
                     >
                        Koleksi Terbaru
                     </h2>
                     <span className="text-sm font-bold text-blue-600 cursor-pointer hover:underline">
                        Lihat Semua
                     </span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                     {products.map((p) => (
                        <div
                           key={p.id}
                           onClick={() => handleProductClick(p)}
                           className={`group cursor-pointer rounded-2xl border overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col relative ${
                              isDarkMode
                                 ? "bg-slate-900 border-slate-800"
                                 : "bg-white border-slate-200"
                           }`}
                        >
                           {/* Image Container */}
                           <div
                              className={`aspect-[4/5] relative overflow-hidden ${
                                 isDarkMode ? "bg-slate-800" : "bg-slate-100"
                              }`}
                           >
                              <img
                                 src={p.image}
                                 alt={p.name}
                                 className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                              />
                              {/* Tags Overlay */}
                              <div className="absolute top-3 left-3 flex flex-col gap-2">
                                 {p.tags &&
                                    p.tags.map((tag, i) => (
                                       <span
                                          key={i}
                                          className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm"
                                       >
                                          {tag}
                                       </span>
                                    ))}
                              </div>
                           </div>

                           {/* Body */}
                           <div className="p-4 flex flex-col flex-1">
                              {/* Title */}
                              <h3
                                 className={`font-bold text-sm md:text-base line-clamp-2 mb-2 leading-snug group-hover:text-blue-600 transition-colors ${
                                    isDarkMode ? "text-white" : "text-slate-900"
                                 }`}
                              >
                                 {p.name}
                              </h3>

                              {/* Price */}
                              <div className="mb-2">
                                 <div className="flex items-baseline gap-2">
                                    <span
                                       className={`font-black text-lg ${
                                          isDarkMode
                                             ? "text-white"
                                             : "text-slate-900"
                                       }`}
                                    >
                                       {formatRupiah(p.price)}
                                    </span>
                                    {p.originalPrice && (
                                       <span className="text-xs text-slate-400 line-through">
                                          {formatRupiah(p.originalPrice)}
                                       </span>
                                    )}
                                 </div>
                                 {p.discount && (
                                    <span className="text-xs text-red-600 font-bold">
                                       Promo - {p.discount}%
                                    </span>
                                 )}
                              </div>

                              {/* Shop Info */}
                              <div className="flex items-center gap-1 text-slate-500 text-xs mb-3">
                                 {p.shop?.city && (
                                    <>
                                       <MapPin size={12} />
                                       <span className="truncate max-w-[100px]">
                                          {p.shop.city}
                                       </span>
                                    </>
                                 )}
                                 {p.shop?.name && (
                                    <>
                                       <span className="text-slate-300">|</span>
                                       <span className="truncate max-w-[80px]">
                                          {p.shop.name}
                                       </span>
                                    </>
                                 )}
                              </div>

                              {/* Rating & Sold */}
                              <div className="flex items-center gap-2 text-xs text-slate-500 mt-auto">
                                 <div className="flex items-center gap-1 text-yellow-500 font-bold">
                                    <Star size={12} fill="currentColor" />
                                    <span>{p.rating}</span>
                                 </div>
                                 <span>•</span>
                                 <span>Terjual {p.sold || 0}</span>
                              </div>

                              {/* Action Buttons (Visible on Hover/Always on Mobile) */}
                              <div
                                 className={`mt-4 pt-4 border-t flex gap-2 ${
                                    isDarkMode
                                       ? "border-slate-800"
                                       : "border-slate-100"
                                 }`}
                              >
                                 <button
                                    onClick={(e) => {
                                       e.stopPropagation();
                                       addToCart(p);
                                    }}
                                    className={`p-2 border rounded-lg hover:text-blue-600 transition-colors ${
                                       isDarkMode
                                          ? "border-slate-700 hover:bg-slate-800 text-slate-400"
                                          : "border-slate-200 hover:bg-slate-50 text-slate-400"
                                    }`}
                                    title="Tambah ke Keranjang"
                                 >
                                    <ShoppingCart size={18} />
                                 </button>
                                 <button
                                    onClick={(e) => {
                                       e.stopPropagation();
                                       addToCart(p);
                                       setView("cart");
                                    }}
                                    className="flex-1 bg-slate-900 text-white text-xs font-bold py-2 rounded-lg hover:bg-slate-800 transition-colors"
                                 >
                                    Beli Sekarang
                                 </button>
                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </section>
            </main>
         ) : view === "cart" ? (
            // --- CART PAGE (NEW) ---
            <main
               className={`max-w-[1400px] mx-auto px-4 py-8 min-h-[calc(100vh-80px)] ${
                  isDarkMode ? "bg-slate-950" : "bg-white"
               }`}
            >
               <button
                  onClick={() => setView("home")}
                  className={`flex items-center gap-2 mb-6 font-medium transition-colors ${
                     isDarkMode
                        ? "text-slate-400 hover:text-white"
                        : "text-slate-500 hover:text-slate-900"
                  }`}
               >
                  <ChevronLeft size={20} /> Lanjut Belanja
               </button>

               <h1
                  className={`text-2xl font-bold mb-8 ${
                     isDarkMode ? "text-white" : "text-slate-900"
                  }`}
               >
                  Keranjang Belanja
               </h1>

               {cartItems.length === 0 ? (
                  <div
                     className={`text-center py-20 rounded-2xl border border-dashed ${
                        isDarkMode
                           ? "bg-slate-900 border-slate-800"
                           : "bg-slate-50 border-slate-200"
                     }`}
                  >
                     <div
                        className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                           isDarkMode
                              ? "bg-slate-800 text-slate-500"
                              : "bg-slate-200 text-slate-400"
                        }`}
                     >
                        <ShoppingCart size={40} />
                     </div>
                     <h2
                        className={`text-xl font-bold mb-2 ${
                           isDarkMode ? "text-white" : "text-slate-700"
                        }`}
                     >
                        Keranjang masih kosong
                     </h2>
                     <p
                        className={`text-sm mb-6 ${
                           isDarkMode ? "text-slate-400" : "text-slate-500"
                        }`}
                     >
                        Yuk isi dengan barang-barang impianmu!
                     </p>
                     <button
                        onClick={() => setView("home")}
                        className="bg-slate-900 text-white px-6 py-2 rounded-full font-bold text-sm hover:bg-slate-800 transition-colors"
                     >
                        Mulai Belanja
                     </button>
                  </div>
               ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                     {/* Cart List */}
                     <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item, idx) => (
                           <div
                              key={idx}
                              className={`flex gap-4 p-4 border rounded-xl hover:shadow-md transition-shadow ${
                                 isDarkMode
                                    ? "bg-slate-900 border-slate-800"
                                    : "bg-white border-slate-200"
                              }`}
                           >
                              <div
                                 className={`w-24 h-24 rounded-lg overflow-hidden shrink-0 ${
                                    isDarkMode ? "bg-slate-800" : "bg-slate-100"
                                 }`}
                              >
                                 <img
                                    src={item.image}
                                    alt={item.name}
                                    className="w-full h-full object-cover"
                                 />
                              </div>
                              <div className="flex-1 flex flex-col justify-between">
                                 <div>
                                    <h3
                                       className={`font-bold line-clamp-1 ${
                                          isDarkMode
                                             ? "text-white"
                                             : "text-slate-900"
                                       }`}
                                    >
                                       {item.name}
                                    </h3>
                                    <p className="text-xs text-slate-500">
                                       {item.category}
                                    </p>
                                 </div>
                                 <div className="flex items-end justify-between">
                                    <div className="font-bold text-blue-600">
                                       {formatRupiah(item.price)}
                                    </div>
                                    <div className="flex items-center gap-3">
                                       <button
                                          onClick={() =>
                                             updateCartQuantity(item.id, -1)
                                          }
                                          className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                                             isDarkMode
                                                ? "border-slate-700 text-slate-300 hover:bg-slate-800"
                                                : "border-slate-200 hover:bg-slate-50"
                                          }`}
                                       >
                                          <Minus size={16} />
                                       </button>
                                       <span
                                          className={`text-sm font-bold w-4 text-center ${
                                             isDarkMode
                                                ? "text-white"
                                                : "text-slate-900"
                                          }`}
                                       >
                                          {item.quantity}
                                       </span>
                                       <button
                                          onClick={() =>
                                             updateCartQuantity(item.id, 1)
                                          }
                                          className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors ${
                                             isDarkMode
                                                ? "border-slate-700 text-slate-300 hover:bg-slate-800"
                                                : "border-slate-200 hover:bg-slate-50"
                                          }`}
                                       >
                                          <Plus size={16} />
                                       </button>
                                    </div>
                                 </div>
                              </div>
                              <button
                                 onClick={() => removeFromCart(item.id)}
                                 className="text-slate-400 hover:text-red-500 self-start p-2"
                              >
                                 <Trash2 size={18} />
                              </button>
                           </div>
                        ))}
                     </div>

                     {/* Order Summary */}
                     <div className="lg:col-span-1">
                        <div
                           className={`border rounded-xl p-6 shadow-sm sticky top-24 ${
                              isDarkMode
                                 ? "bg-slate-900 border-slate-800"
                                 : "bg-white border-slate-200"
                           }`}
                        >
                           <h3
                              className={`font-bold text-lg mb-4 ${
                                 isDarkMode ? "text-white" : "text-slate-900"
                              }`}
                           >
                              Ringkasan Belanja
                           </h3>
                           <div className="space-y-3 mb-6">
                              <div
                                 className={`flex justify-between text-sm ${
                                    isDarkMode
                                       ? "text-slate-400"
                                       : "text-slate-600"
                                 }`}
                              >
                                 <span>
                                    Total Harga ({cartItems.length} barang)
                                 </span>
                                 <span>{formatRupiah(cartTotal)}</span>
                              </div>
                              <div
                                 className={`flex justify-between text-sm ${
                                    isDarkMode
                                       ? "text-slate-400"
                                       : "text-slate-600"
                                 }`}
                              >
                                 <span>Diskon</span>
                                 <span className="text-green-600 font-medium">
                                    -Rp 0
                                 </span>
                              </div>
                           </div>
                           <hr
                              className={`mb-4 ${
                                 isDarkMode
                                    ? "border-slate-700"
                                    : "border-slate-100"
                              }`}
                           />
                           <div className="flex justify-between items-center mb-6">
                              <span
                                 className={`font-bold text-lg ${
                                    isDarkMode ? "text-white" : "text-slate-900"
                                 }`}
                              >
                                 Total Tagihan
                              </span>
                              <span className="font-bold text-xl text-blue-600">
                                 {formatRupiah(cartTotal)}
                              </span>
                           </div>
                           <button className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl shadow-lg hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
                              Beli Sekarang
                           </button>
                        </div>
                     </div>
                  </div>
               )}
            </main>
         ) : view === "product_detail" ? (
            // --- PRODUCT DETAIL PAGE ---
            <main
               className={`max-w-[1400px] mx-auto px-4 py-8 min-h-[calc(100vh-80px)] ${
                  isDarkMode ? "bg-slate-950" : "bg-white"
               }`}
            >
               <button
                  onClick={() => setView("home")}
                  className={`flex items-center gap-2 mb-6 font-medium transition-colors ${
                     isDarkMode
                        ? "text-slate-400 hover:text-white"
                        : "text-slate-500 hover:text-slate-900"
                  }`}
               >
                  <ChevronLeft size={20} /> Kembali
               </button>

               {selectedProductDetail && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                     {/* Left: Images */}
                     <div className="space-y-4">
                        <div
                           className={`aspect-square rounded-2xl overflow-hidden shadow-sm ${
                              isDarkMode ? "bg-slate-900" : "bg-slate-100"
                           }`}
                        >
                           <img
                              src={selectedProductDetail.image}
                              alt={selectedProductDetail.name}
                              className="w-full h-full object-cover"
                           />
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                           {[1, 2, 3, 4].map((i) => (
                              <div
                                 key={i}
                                 className={`aspect-square rounded-lg cursor-pointer transition-all overflow-hidden ${
                                    isDarkMode
                                       ? "bg-slate-900 hover:ring-2 ring-slate-700"
                                       : "bg-slate-100 hover:ring-2 ring-slate-900"
                                 }`}
                              >
                                 <img
                                    src={selectedProductDetail.image}
                                    alt="thumbnail"
                                    className="w-full h-full object-cover opacity-70 hover:opacity-100"
                                 />
                              </div>
                           ))}
                        </div>
                     </div>

                     {/* Right: Info */}
                     <div>
                        <div className="mb-6">
                           <span className="text-slate-500 text-sm font-medium">
                              {selectedProductDetail.category}
                           </span>
                           <h1
                              className={`text-3xl font-black mb-2 ${
                                 isDarkMode ? "text-white" : "text-slate-900"
                              }`}
                           >
                              {selectedProductDetail.name}
                           </h1>
                           <div className="flex items-center gap-4 text-sm mb-4">
                              <div className="flex items-center gap-1 text-yellow-500 font-bold">
                                 <Star size={16} fill="currentColor" />{" "}
                                 {selectedProductDetail.rating}
                              </div>
                              <div className="text-slate-400">•</div>
                              <div className="text-slate-500">
                                 Terjual {selectedProductDetail.sold || "100+"}
                              </div>
                              <div className="text-slate-400">•</div>
                              <div className="text-green-600 font-bold flex items-center gap-1">
                                 <CheckCircle size={14} /> Stok Tersedia
                              </div>
                           </div>
                           <div className="mb-2">
                              <h2 className="text-3xl font-bold text-blue-600">
                                 {formatRupiah(selectedProductDetail.price)}
                              </h2>
                              {selectedProductDetail.originalPrice && (
                                 <div className="flex items-center gap-2 mt-1">
                                    <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded text-xs font-bold">
                                       {selectedProductDetail.discount}%
                                    </span>
                                    <span className="text-lg text-slate-400 line-through">
                                       {formatRupiah(
                                          selectedProductDetail.originalPrice
                                       )}
                                    </span>
                                 </div>
                              )}
                           </div>
                        </div>

                        <hr
                           className={`mb-6 ${
                              isDarkMode
                                 ? "border-slate-800"
                                 : "border-slate-100"
                           }`}
                        />

                        <div className="space-y-6 mb-8">
                           <div>
                              <h3
                                 className={`font-bold mb-2 ${
                                    isDarkMode ? "text-white" : "text-slate-900"
                                 }`}
                              >
                                 Deskripsi Produk
                              </h3>
                              <p
                                 className={`text-sm leading-relaxed ${
                                    isDarkMode
                                       ? "text-slate-400"
                                       : "text-slate-600"
                                 }`}
                              >
                                 {selectedProductDetail.description ||
                                    "Produk berkualitas tinggi dari InkKoe Studio. Didesain untuk kenyamanan dan gaya maksimal. Cocok untuk penggunaan sehari-hari atau sebagai merchandise eksklusif."}
                              </p>
                           </div>

                           <div>
                              <h3
                                 className={`font-bold mb-3 ${
                                    isDarkMode ? "text-white" : "text-slate-900"
                                 }`}
                              >
                                 Spesifikasi
                              </h3>
                              <div
                                 className={`rounded-xl p-4 border ${
                                    isDarkMode
                                       ? "bg-slate-900 border-slate-800"
                                       : "bg-slate-50 border-slate-100"
                                 }`}
                              >
                                 <table className="w-full text-sm">
                                    <tbody>
                                       {(
                                          selectedProductDetail.specs || [
                                             {
                                                label: "Kondisi",
                                                value: "Baru",
                                             },
                                             {
                                                label: "Min. Pemesanan",
                                                value: "1 Buah",
                                             },
                                             {
                                                label: "Kategori",
                                                value: selectedProductDetail.category,
                                             },
                                          ]
                                       ).map((spec, idx) => (
                                          <tr
                                             key={idx}
                                             className={`border-b last:border-0 ${
                                                isDarkMode
                                                   ? "border-slate-800"
                                                   : "border-slate-200"
                                             }`}
                                          >
                                             <td className="py-2 text-slate-500 w-1/3">
                                                {spec.label}
                                             </td>
                                             <td
                                                className={`py-2 font-medium ${
                                                   isDarkMode
                                                      ? "text-slate-300"
                                                      : "text-slate-900"
                                                }`}
                                             >
                                                {spec.value}
                                             </td>
                                          </tr>
                                       ))}
                                    </tbody>
                                 </table>
                              </div>
                           </div>

                           {/* Layanan Tambahan Icons */}
                           <div className="flex gap-6 text-xs text-slate-500">
                              <div className="flex flex-col items-center gap-1">
                                 <Truck
                                    size={20}
                                    className={
                                       isDarkMode
                                          ? "text-white"
                                          : "text-slate-900"
                                    }
                                 />
                                 <span>Siap Kirim</span>
                              </div>
                              <div className="flex flex-col items-center gap-1">
                                 <Shield
                                    size={20}
                                    className={
                                       isDarkMode
                                          ? "text-white"
                                          : "text-slate-900"
                                    }
                                 />
                                 <span>Garansi</span>
                              </div>
                              <div className="flex flex-col items-center gap-1">
                                 <Share2
                                    size={20}
                                    className={
                                       isDarkMode
                                          ? "text-white"
                                          : "text-slate-900"
                                    }
                                 />
                                 <span>Bagikan</span>
                              </div>
                           </div>
                        </div>

                        <div
                           className={`flex gap-4 sticky bottom-0 py-4 border-t md:static md:border-none md:p-0 ${
                              isDarkMode
                                 ? "bg-slate-950 border-slate-800"
                                 : "bg-white border-slate-100"
                           }`}
                        >
                           <button
                              onClick={() =>
                                 handleCustomFromDetail(selectedProductDetail)
                              }
                              className={`flex-1 border-2 font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 ${
                                 isDarkMode
                                    ? "bg-transparent border-white text-white hover:bg-white/10"
                                    : "bg-white border-slate-900 text-slate-900 hover:bg-slate-50"
                              }`}
                           >
                              <PenTool size={18} /> Custom Produk Ini
                           </button>
                           <button
                              onClick={() => addToCart(selectedProductDetail)}
                              className="flex-1 bg-slate-900 text-white font-bold py-3.5 rounded-xl shadow-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
                           >
                              <ShoppingCart size={18} /> + Keranjang
                           </button>
                           <button
                              className={`p-3.5 border rounded-xl transition-colors ${
                                 isDarkMode
                                    ? "border-slate-700 text-white hover:bg-slate-800"
                                    : "border-slate-200 hover:bg-red-50 hover:border-red-200 hover:text-red-500"
                              }`}
                           >
                              <Heart size={20} />
                           </button>
                        </div>
                     </div>
                  </div>
               )}
            </main>
         ) : view === "market" ? (
            // --- MARKET / SELLER DASHBOARD VIEW ---
            <main
               className={`min-h-[calc(100vh-80px)] flex ${
                  isDarkMode ? "bg-slate-950" : "bg-slate-50"
               }`}
            >
               {/* SIDEBAR */}
               <aside
                  className={`w-64 border-r hidden lg:block sticky top-20 h-[calc(100vh-80px)] overflow-y-auto ${
                     isDarkMode
                        ? "bg-slate-900 border-slate-800"
                        : "bg-white border-slate-200"
                  }`}
               >
                  <div className="p-6">
                     <div className="flex items-center gap-3 mb-8">
                        <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xl">
                           Y
                        </div>
                        <div>
                           <h3
                              className={`font-bold ${
                                 isDarkMode ? "text-white" : "text-slate-900"
                              }`}
                           >
                              Yukihime Store
                           </h3>
                           <div className="flex items-center gap-1 text-xs text-slate-500">
                              <Star
                                 size={12}
                                 className="fill-yellow-400 text-yellow-400"
                              />{" "}
                              4.9 • Power Merchant
                           </div>
                        </div>
                     </div>

                     <nav className="space-y-1">
                        {[
                           {
                              id: "home",
                              name: "Home",
                              icon: <LayoutDashboard size={18} />,
                           },
                           {
                              id: "products",
                              name: "Produk",
                              icon: <Box size={18} />,
                           },
                           {
                              id: "orders",
                              name: "Pesanan",
                              icon: <Package size={18} />,
                           },
                           {
                              id: "stats",
                              name: "Statistik",
                              icon: <BarChart3 size={18} />,
                           },
                        ].map((item) => (
                           <div
                              key={item.id}
                              onClick={() => setMarketTab(item.id)}
                              className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer text-sm font-medium transition-colors ${
                                 marketTab === item.id
                                    ? "bg-blue-600 text-white"
                                    : isDarkMode
                                    ? "text-slate-400 hover:bg-slate-800 hover:text-white"
                                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                              }`}
                           >
                              {item.icon} {item.name}
                           </div>
                        ))}
                        <div
                           className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer text-sm font-medium ${
                              isDarkMode
                                 ? "text-slate-400 hover:text-white"
                                 : "text-slate-400 hover:text-slate-600"
                           }`}
                        >
                           <Settings size={18} /> Pengaturan
                        </div>
                     </nav>
                  </div>
               </aside>

               {/* MAIN DASHBOARD CONTENT */}
               <div className="flex-1 p-4 md:p-8 overflow-y-auto">
                  {/* --- DASHBOARD HOME --- */}
                  {marketTab === "home" && (
                     <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                        {/* Left Column (Penting Hari Ini + Chart) */}
                        <div className="xl:col-span-2 space-y-8">
                           {/* PENTING HARI INI */}
                           <div
                              className={`rounded-xl shadow-sm border p-6 ${
                                 isDarkMode
                                    ? "bg-slate-900 border-slate-800"
                                    : "bg-white border-slate-200"
                              }`}
                           >
                              <h2
                                 className={`text-lg font-bold mb-1 ${
                                    isDarkMode ? "text-white" : "text-slate-900"
                                 }`}
                              >
                                 Penting hari ini
                              </h2>
                              <p
                                 className={`text-xs mb-6 ${
                                    isDarkMode
                                       ? "text-slate-400"
                                       : "text-slate-500"
                                 }`}
                              >
                                 Aktivitas yang perlu kamu pantau untuk jaga
                                 kepuasan pembeli
                              </p>

                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                 <div
                                    className={`border rounded-lg p-4 cursor-pointer transition-shadow hover:shadow-md ${
                                       isDarkMode
                                          ? "border-slate-700 hover:bg-slate-800"
                                          : "border-slate-100 hover:bg-white"
                                    }`}
                                 >
                                    <div className="text-slate-500 text-xs mb-1">
                                       Pesanan baru
                                    </div>
                                    <div
                                       className={`text-2xl font-bold mb-1 ${
                                          isDarkMode
                                             ? "text-white"
                                             : "text-slate-900"
                                       }`}
                                    >
                                       40
                                    </div>
                                    <div className="text-[10px] font-bold text-green-600">
                                       +Rp2.5 juta
                                    </div>
                                 </div>
                                 <div
                                    className={`border rounded-lg p-4 cursor-pointer transition-shadow hover:shadow-md ${
                                       isDarkMode
                                          ? "border-slate-700 hover:bg-slate-800"
                                          : "border-slate-100 hover:bg-white"
                                    }`}
                                 >
                                    <div className="text-slate-500 text-xs mb-1">
                                       Siap dikirim
                                    </div>
                                    <div
                                       className={`text-2xl font-bold mb-1 ${
                                          isDarkMode
                                             ? "text-white"
                                             : "text-slate-900"
                                       }`}
                                    >
                                       32
                                    </div>
                                    <div className="text-[10px] font-bold text-green-600">
                                       +Rp2.5 juta
                                    </div>
                                 </div>
                                 <div
                                    className={`border rounded-lg p-4 cursor-pointer transition-shadow hover:shadow-md ${
                                       isDarkMode
                                          ? "border-slate-700 hover:bg-slate-800"
                                          : "border-slate-100 hover:bg-white"
                                    }`}
                                 >
                                    <div className="text-slate-500 text-xs mb-1 flex items-center gap-1">
                                       Komplain <AlertCircle size={10} />
                                    </div>
                                    <div
                                       className={`text-2xl font-bold mb-1 ${
                                          isDarkMode
                                             ? "text-white"
                                             : "text-slate-900"
                                       }`}
                                    >
                                       1
                                    </div>
                                    <div className="text-[10px] text-slate-300">
                                       Segera proses
                                    </div>
                                 </div>
                                 <div
                                    className={`border rounded-lg p-4 cursor-pointer transition-shadow hover:shadow-md ${
                                       isDarkMode
                                          ? "border-slate-700 hover:bg-slate-800"
                                          : "border-slate-100 hover:bg-white"
                                    }`}
                                 >
                                    <div className="text-slate-500 text-xs mb-1">
                                       Chat baru
                                    </div>
                                    <div
                                       className={`text-2xl font-bold mb-1 ${
                                          isDarkMode
                                             ? "text-white"
                                             : "text-slate-900"
                                       }`}
                                    >
                                       42
                                    </div>
                                    <div className="text-[10px] text-slate-300">
                                       Balas sekarang
                                    </div>
                                 </div>
                              </div>

                              <div className="grid grid-cols-2 gap-4 mt-4">
                                 <div
                                    className={`border rounded-lg p-4 cursor-pointer transition-shadow hover:shadow-md ${
                                       isDarkMode
                                          ? "border-slate-700 hover:bg-slate-800"
                                          : "border-slate-100 hover:bg-white"
                                    }`}
                                 >
                                    <div className="text-slate-500 text-xs mb-1">
                                       Diskusi baru
                                    </div>
                                    <div
                                       className={`text-2xl font-bold ${
                                          isDarkMode
                                             ? "text-white"
                                             : "text-slate-900"
                                       }`}
                                    >
                                       15
                                    </div>
                                 </div>
                                 <div
                                    className={`border rounded-lg p-4 cursor-pointer transition-shadow hover:shadow-md ${
                                       isDarkMode
                                          ? "border-slate-700 hover:bg-slate-800"
                                          : "border-slate-100 hover:bg-white"
                                    }`}
                                 >
                                    <div className="text-slate-500 text-xs mb-1">
                                       Ulasan baru
                                    </div>
                                    <div
                                       className={`text-2xl font-bold ${
                                          isDarkMode
                                             ? "text-white"
                                             : "text-slate-900"
                                       }`}
                                    >
                                       23
                                    </div>
                                 </div>
                              </div>
                           </div>

                           {/* CHART DI HOME */}
                           <StatsChart isDarkMode={isDarkMode} />
                        </div>

                        {/* Right Column (Tips) */}
                        <div className="space-y-6">
                           <div
                              className={`rounded-xl shadow-sm border p-6 ${
                                 isDarkMode
                                    ? "bg-slate-900 border-slate-800"
                                    : "bg-white border-slate-200"
                              }`}
                           >
                              <h2
                                 className={`text-lg font-bold mb-1 ${
                                    isDarkMode ? "text-white" : "text-slate-900"
                                 }`}
                              >
                                 Tips & trik berjualan
                              </h2>
                              <p
                                 className={`text-xs mb-4 ${
                                    isDarkMode
                                       ? "text-slate-400"
                                       : "text-slate-500"
                                 }`}
                              >
                                 Kumpulan info untuk tingkatkan performa toko
                              </p>

                              <div className="rounded-xl overflow-hidden mb-6 relative group cursor-pointer">
                                 <div className="bg-gradient-to-br from-green-400 to-blue-500 h-32 w-full flex items-center justify-center text-white">
                                    <Shirt size={48} className="opacity-50" />
                                 </div>
                                 <div className="absolute inset-0 p-4 flex flex-col justify-end bg-gradient-to-t from-black/60 to-transparent">
                                    <span className="text-[10px] bg-yellow-400 text-black px-2 py-0.5 rounded w-max font-bold mb-1">
                                       PROMO
                                    </span>
                                    <h3 className="text-white font-bold text-sm">
                                       SENIN FASHION PRIA
                                    </h3>
                                    <p className="text-white/80 text-[10px]">
                                       Cek celana pendek santai di sini
                                    </p>
                                 </div>
                              </div>

                              <div className="space-y-4">
                                 <div className="flex gap-3 cursor-pointer group">
                                    <div
                                       className={`w-16 h-12 rounded-lg flex items-center justify-center shrink-0 ${
                                          isDarkMode
                                             ? "bg-purple-900/30 text-purple-400"
                                             : "bg-purple-100 text-purple-600"
                                       }`}
                                    >
                                       <MessageSquare size={20} />
                                    </div>
                                    <div>
                                       <h4
                                          className={`font-bold text-xs group-hover:text-blue-600 line-clamp-2 ${
                                             isDarkMode
                                                ? "text-white"
                                                : "text-slate-800"
                                          }`}
                                       >
                                          Cara meningkatkan respon chat agar
                                          pembeli senang
                                       </h4>
                                       <p className="text-[10px] text-slate-400 mt-1">
                                          Info • 24 Sep 25
                                       </p>
                                    </div>
                                 </div>
                                 <div className="flex gap-3 cursor-pointer group">
                                    <div
                                       className={`w-16 h-12 rounded-lg flex items-center justify-center shrink-0 ${
                                          isDarkMode
                                             ? "bg-orange-900/30 text-orange-400"
                                             : "bg-orange-100 text-orange-600"
                                       }`}
                                    >
                                       <DollarSign size={20} />
                                    </div>
                                    <div>
                                       <h4
                                          className={`font-bold text-xs group-hover:text-blue-600 line-clamp-2 ${
                                             isDarkMode
                                                ? "text-white"
                                                : "text-slate-800"
                                          }`}
                                       >
                                          Kredit usaha ditolak? Coba tips jitu
                                          ini!
                                       </h4>
                                       <p className="text-[10px] text-slate-400 mt-1">
                                          Info • 22 Sep 25
                                       </p>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  )}

                  {/* --- PRODUCT MANAGEMENT (CRUD) --- */}
                  {marketTab === "products" && (
                     <div className="space-y-6">
                        <div className="flex justify-between items-center">
                           <h2
                              className={`text-xl font-bold ${
                                 isDarkMode ? "text-white" : "text-slate-900"
                              }`}
                           >
                              Daftar Produk
                           </h2>
                           <button
                              onClick={() => handleOpenProductModal()}
                              className="bg-slate-900 text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-slate-800"
                           >
                              <Plus size={16} /> Tambah Produk
                           </button>
                        </div>

                        <div
                           className={`rounded-xl shadow-sm border overflow-hidden ${
                              isDarkMode
                                 ? "bg-slate-900 border-slate-800"
                                 : "bg-white border-slate-200"
                           }`}
                        >
                           <table className="w-full text-left text-sm">
                              <thead
                                 className={`border-b ${
                                    isDarkMode
                                       ? "bg-slate-800 border-slate-700"
                                       : "bg-slate-50 border-slate-200"
                                 }`}
                              >
                                 <tr>
                                    <th
                                       className={`p-4 font-bold ${
                                          isDarkMode
                                             ? "text-slate-300"
                                             : "text-slate-600"
                                       }`}
                                    >
                                       Info Produk
                                    </th>
                                    <th
                                       className={`p-4 font-bold ${
                                          isDarkMode
                                             ? "text-slate-300"
                                             : "text-slate-600"
                                       }`}
                                    >
                                       Kategori
                                    </th>
                                    <th
                                       className={`p-4 font-bold ${
                                          isDarkMode
                                             ? "text-slate-300"
                                             : "text-slate-600"
                                       }`}
                                    >
                                       Harga
                                    </th>
                                    <th
                                       className={`p-4 font-bold text-right ${
                                          isDarkMode
                                             ? "text-slate-300"
                                             : "text-slate-600"
                                       }`}
                                    >
                                       Aksi
                                    </th>
                                 </tr>
                              </thead>
                              <tbody
                                 className={`divide-y ${
                                    isDarkMode
                                       ? "divide-slate-800"
                                       : "divide-slate-100"
                                 }`}
                              >
                                 {products.map((p) => (
                                    <tr
                                       key={p.id}
                                       className={`transition-colors ${
                                          isDarkMode
                                             ? "hover:bg-slate-800"
                                             : "hover:bg-slate-50"
                                       }`}
                                    >
                                       <td className="p-4">
                                          <div className="flex items-center gap-4">
                                             <div
                                                className={`w-12 h-12 rounded-lg overflow-hidden shrink-0 ${
                                                   isDarkMode
                                                      ? "bg-slate-800"
                                                      : "bg-slate-100"
                                                }`}
                                             >
                                                <img
                                                   src={p.image}
                                                   alt={p.name}
                                                   className="w-full h-full object-cover"
                                                />
                                             </div>
                                             <div
                                                className={`font-bold line-clamp-1 max-w-[200px] ${
                                                   isDarkMode
                                                      ? "text-white"
                                                      : "text-slate-900"
                                                }`}
                                             >
                                                {p.name}
                                             </div>
                                          </div>
                                       </td>
                                       <td className="p-4 text-slate-500">
                                          {p.category}
                                       </td>
                                       <td
                                          className={`p-4 font-bold ${
                                             isDarkMode
                                                ? "text-white"
                                                : "text-slate-900"
                                          }`}
                                       >
                                          {formatRupiah(p.price)}
                                       </td>
                                       <td className="p-4 text-right">
                                          <div className="flex justify-end gap-2">
                                             <button
                                                onClick={() =>
                                                   handleOpenProductModal(p)
                                                }
                                                className={`p-2 rounded-lg ${
                                                   isDarkMode
                                                      ? "text-blue-400 hover:bg-slate-700"
                                                      : "text-blue-600 hover:bg-blue-50"
                                                }`}
                                             >
                                                <Pencil size={16} />
                                             </button>
                                             <button
                                                onClick={() =>
                                                   handleDeleteProduct(p.id)
                                                }
                                                className={`p-2 rounded-lg ${
                                                   isDarkMode
                                                      ? "text-red-400 hover:bg-slate-700"
                                                      : "text-red-600 hover:bg-red-50"
                                                }`}
                                             >
                                                <Trash2 size={16} />
                                             </button>
                                          </div>
                                       </td>
                                    </tr>
                                 ))}
                              </tbody>
                           </table>
                           {products.length === 0 && (
                              <div className="p-8 text-center text-slate-500">
                                 Belum ada produk. Tambahkan sekarang!
                              </div>
                           )}
                        </div>
                     </div>
                  )}

                  {/* --- ORDER MANAGEMENT (PESANAN) --- */}
                  {marketTab === "orders" && (
                     <div className="space-y-6">
                        <h2
                           className={`text-xl font-bold ${
                              isDarkMode ? "text-white" : "text-slate-900"
                           }`}
                        >
                           Daftar Pesanan
                        </h2>

                        {/* Status Tabs */}
                        <div
                           className={`flex gap-2 overflow-x-auto pb-2 border-b ${
                              isDarkMode
                                 ? "border-slate-800"
                                 : "border-slate-200"
                           }`}
                        >
                           {[
                              { id: "all", label: "Semua" },
                              { id: "new", label: "Pesanan Baru" },
                              { id: "ready", label: "Siap Dikirim" },
                              { id: "shipping", label: "Dalam Pengiriman" },
                              { id: "done", label: "Selesai" },
                              { id: "cancelled", label: "Dibatalkan" },
                           ].map((tab) => (
                              <button
                                 key={tab.id}
                                 onClick={() => setOrderStatusTab(tab.id)}
                                 className={`px-4 py-2 text-sm font-bold whitespace-nowrap rounded-full transition-colors ${
                                    orderStatusTab === tab.id
                                       ? "bg-slate-900 text-white"
                                       : isDarkMode
                                       ? "text-slate-400 hover:bg-slate-800"
                                       : "text-slate-500 hover:bg-slate-100"
                                 }`}
                              >
                                 {tab.label}
                              </button>
                           ))}
                        </div>

                        {/* Order List */}
                        <div className="space-y-4">
                           {SEED_ORDERS.filter(
                              (o) =>
                                 orderStatusTab === "all" ||
                                 o.status === orderStatusTab
                           ).map((order) => (
                              <div
                                 key={order.id}
                                 className={`border rounded-xl p-6 shadow-sm ${
                                    isDarkMode
                                       ? "bg-slate-900 border-slate-800"
                                       : "bg-white border-slate-200"
                                 }`}
                              >
                                 <div
                                    className={`flex justify-between items-center mb-4 border-b pb-4 ${
                                       isDarkMode
                                          ? "border-slate-800"
                                          : "border-slate-50"
                                    }`}
                                 >
                                    <div className="flex items-center gap-4 text-sm">
                                       <span
                                          className={`font-bold ${
                                             isDarkMode
                                                ? "text-white"
                                                : "text-slate-900"
                                          }`}
                                       >
                                          {order.invoice}
                                       </span>
                                       <span className="text-slate-400">|</span>
                                       <span className="text-slate-500 flex items-center gap-1">
                                          <User size={14} /> {order.customer}
                                       </span>
                                       <span className="text-slate-400">|</span>
                                       <span className="text-slate-500 flex items-center gap-1">
                                          <Clock size={14} /> {order.date}
                                       </span>
                                    </div>
                                    <div>
                                       {order.status === "new" && (
                                          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">
                                             Pesanan Baru
                                          </span>
                                       )}
                                       {order.status === "ready" && (
                                          <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">
                                             Siap Dikirim
                                          </span>
                                       )}
                                       {order.status === "shipping" && (
                                          <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-bold">
                                             Dalam Pengiriman
                                          </span>
                                       )}
                                       {order.status === "done" && (
                                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">
                                             Selesai
                                          </span>
                                       )}
                                    </div>
                                 </div>

                                 {order.items.map((item, idx) => (
                                    <div key={idx} className="flex gap-4 mb-4">
                                       <div
                                          className={`w-16 h-16 rounded-lg shrink-0 overflow-hidden ${
                                             isDarkMode
                                                ? "bg-slate-800"
                                                : "bg-slate-100"
                                          }`}
                                       >
                                          {/* Placeholder image for order item */}
                                          <div
                                             className={`w-full h-full flex items-center justify-center ${
                                                isDarkMode
                                                   ? "bg-slate-800 text-slate-600"
                                                   : "bg-slate-200 text-slate-400"
                                             }`}
                                          >
                                             <ImageIcon size={20} />
                                          </div>
                                       </div>
                                       <div className="flex-1">
                                          <h4
                                             className={`font-bold text-sm ${
                                                isDarkMode
                                                   ? "text-white"
                                                   : "text-slate-900"
                                             }`}
                                          >
                                             {item.name}
                                          </h4>
                                          <p className="text-xs text-slate-500">
                                             Varian: {item.variant}
                                          </p>
                                          <p className="text-xs text-slate-500">
                                             {item.qty} x{" "}
                                             {formatRupiah(item.price)}
                                          </p>
                                       </div>
                                       <div className="text-right">
                                          <p className="text-xs text-slate-500 mb-1">
                                             Total Harga
                                          </p>
                                          <p
                                             className={`font-bold ${
                                                isDarkMode
                                                   ? "text-white"
                                                   : "text-slate-900"
                                             }`}
                                          >
                                             {formatRupiah(
                                                item.qty * item.price
                                             )}
                                          </p>
                                       </div>
                                    </div>
                                 ))}

                                 <div
                                    className={`flex justify-between items-center mt-6 pt-4 border-t ${
                                       isDarkMode
                                          ? "border-slate-800"
                                          : "border-slate-100"
                                    }`}
                                 >
                                    <div className="text-xs text-slate-500 flex items-center gap-2">
                                       <Truck size={14} /> Kurir:{" "}
                                       <span
                                          className={`font-bold ${
                                             isDarkMode
                                                ? "text-slate-300"
                                                : "text-slate-700"
                                          }`}
                                       >
                                          {order.courier}
                                       </span>
                                    </div>
                                    <div className="flex gap-3">
                                       {order.status === "new" && (
                                          <>
                                             <button
                                                className={`border px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                                                   isDarkMode
                                                      ? "border-slate-700 text-slate-400 hover:bg-slate-800"
                                                      : "border-slate-300 text-slate-600 hover:bg-slate-50"
                                                }`}
                                             >
                                                Tolak Pesanan
                                             </button>
                                             <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-800">
                                                Terima Pesanan
                                             </button>
                                          </>
                                       )}
                                       {order.status === "ready" && (
                                          <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-slate-800">
                                             Request Pickup
                                          </button>
                                       )}
                                       {order.status === "shipping" && (
                                          <button
                                             className={`border px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                                                isDarkMode
                                                   ? "border-slate-700 text-slate-400 hover:bg-slate-800"
                                                   : "border-slate-300 text-slate-600 hover:bg-slate-50"
                                             }`}
                                          >
                                             Lacak Pengiriman
                                          </button>
                                       )}
                                       {order.status === "done" && (
                                          <button
                                             className={`border px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                                                isDarkMode
                                                   ? "border-slate-700 text-slate-400 hover:bg-slate-800"
                                                   : "border-slate-300 text-slate-600 hover:bg-slate-50"
                                             }`}
                                          >
                                             Lihat Ulasan
                                          </button>
                                       )}
                                    </div>
                                 </div>
                              </div>
                           ))}
                           {SEED_ORDERS.filter(
                              (o) =>
                                 orderStatusTab === "all" ||
                                 o.status === orderStatusTab
                           ).length === 0 && (
                              <div
                                 className={`text-center py-12 text-slate-400 rounded-xl border border-dashed ${
                                    isDarkMode
                                       ? "bg-slate-900 border-slate-800"
                                       : "bg-slate-50 border-slate-200"
                                 }`}
                              >
                                 <Package
                                    size={48}
                                    className="mx-auto mb-2 opacity-50"
                                 />
                                 <p>Tidak ada pesanan di tab ini.</p>
                              </div>
                           )}
                        </div>
                     </div>
                  )}

                  {/* --- STATISTIK --- */}
                  {marketTab === "stats" && (
                     <div className="space-y-6">
                        <h2
                           className={`text-xl font-bold ${
                              isDarkMode ? "text-white" : "text-slate-900"
                           }`}
                        >
                           Analisis & Statistik
                        </h2>

                        {/* Summary Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                           <div
                              className={`p-6 rounded-xl border shadow-sm flex items-center justify-between ${
                                 isDarkMode
                                    ? "bg-slate-900 border-slate-800"
                                    : "bg-white border-slate-200"
                              }`}
                           >
                              <div>
                                 <p className="text-slate-500 text-xs mb-1">
                                    Total Pengunjung
                                 </p>
                                 <h3
                                    className={`text-2xl font-bold ${
                                       isDarkMode
                                          ? "text-white"
                                          : "text-slate-900"
                                    }`}
                                 >
                                    45.2K
                                 </h3>
                                 <p className="text-xs text-green-600 font-bold mt-1">
                                    ▲ 12% Bulan ini
                                 </p>
                              </div>
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                                 <Users size={20} />
                              </div>
                           </div>
                           <div
                              className={`p-6 rounded-xl border shadow-sm flex items-center justify-between ${
                                 isDarkMode
                                    ? "bg-slate-900 border-slate-800"
                                    : "bg-white border-slate-200"
                              }`}
                           >
                              <div>
                                 <p className="text-slate-500 text-xs mb-1">
                                    Total Penjualan
                                 </p>
                                 <h3
                                    className={`text-2xl font-bold ${
                                       isDarkMode
                                          ? "text-white"
                                          : "text-slate-900"
                                    }`}
                                 >
                                    Rp 128.5Jt
                                 </h3>
                                 <p className="text-xs text-green-600 font-bold mt-1">
                                    ▲ 8% Bulan ini
                                 </p>
                              </div>
                              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                 <DollarSign size={20} />
                              </div>
                           </div>
                           <div
                              className={`p-6 rounded-xl border shadow-sm flex items-center justify-between ${
                                 isDarkMode
                                    ? "bg-slate-900 border-slate-800"
                                    : "bg-white border-slate-200"
                              }`}
                           >
                              <div>
                                 <p className="text-slate-500 text-xs mb-1">
                                    Produk Dilihat
                                 </p>
                                 <h3
                                    className={`text-2xl font-bold ${
                                       isDarkMode
                                          ? "text-white"
                                          : "text-slate-900"
                                    }`}
                                 >
                                    12.4K
                                 </h3>
                                 <p className="text-xs text-red-500 font-bold mt-1">
                                    ▼ 2% Bulan ini
                                 </p>
                              </div>
                              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center text-purple-600">
                                 <Eye size={20} />
                              </div>
                           </div>
                        </div>

                        {/* Main Chart */}
                        <StatsChart isDarkMode={isDarkMode} />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           <div
                              className={`p-6 rounded-xl border shadow-sm ${
                                 isDarkMode
                                    ? "bg-slate-900 border-slate-800"
                                    : "bg-white border-slate-200"
                              }`}
                           >
                              <h3
                                 className={`font-bold mb-4 ${
                                    isDarkMode ? "text-white" : "text-slate-900"
                                 }`}
                              >
                                 Produk Terlaris
                              </h3>
                              <div className="space-y-4">
                                 {[1, 2, 3].map((i) => (
                                    <div
                                       key={i}
                                       className="flex items-center gap-4"
                                    >
                                       <div
                                          className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-slate-400 ${
                                             isDarkMode
                                                ? "bg-slate-800"
                                                : "bg-slate-100"
                                          }`}
                                       >
                                          #{i}
                                       </div>
                                       <div className="flex-1">
                                          <h4
                                             className={`text-sm font-bold ${
                                                isDarkMode
                                                   ? "text-white"
                                                   : "text-slate-900"
                                             }`}
                                          >
                                             Kaos Custom Premium
                                          </h4>
                                          <p className="text-xs text-slate-500">
                                             230 Terjual
                                          </p>
                                       </div>
                                       <span
                                          className={`text-sm font-bold ${
                                             isDarkMode
                                                ? "text-white"
                                                : "text-slate-900"
                                          }`}
                                       >
                                          Rp 23.5jt
                                       </span>
                                    </div>
                                 ))}
                              </div>
                           </div>
                           <div
                              className={`p-6 rounded-xl border shadow-sm ${
                                 isDarkMode
                                    ? "bg-slate-900 border-slate-800"
                                    : "bg-white border-slate-200"
                              }`}
                           >
                              <h3
                                 className={`font-bold mb-4 ${
                                    isDarkMode ? "text-white" : "text-slate-900"
                                 }`}
                              >
                                 Demografi Pembeli
                              </h3>
                              <div className="space-y-4">
                                 <div>
                                    <div className="flex justify-between text-xs mb-1">
                                       <span>Pria</span>
                                       <span>65%</span>
                                    </div>
                                    <div
                                       className={`w-full rounded-full h-2 ${
                                          isDarkMode
                                             ? "bg-slate-800"
                                             : "bg-slate-100"
                                       }`}
                                    >
                                       <div className="bg-blue-600 h-2 rounded-full w-[65%]"></div>
                                    </div>
                                 </div>
                                 <div>
                                    <div className="flex justify-between text-xs mb-1">
                                       <span>Wanita</span>
                                       <span>35%</span>
                                    </div>
                                    <div
                                       className={`w-full rounded-full h-2 ${
                                          isDarkMode
                                             ? "bg-slate-800"
                                             : "bg-slate-100"
                                       }`}
                                    >
                                       <div className="bg-pink-500 h-2 rounded-full w-[35%]"></div>
                                    </div>
                                 </div>
                                 <div
                                    className={`pt-4 border-t ${
                                       isDarkMode
                                          ? "border-slate-800"
                                          : "border-slate-100"
                                    }`}
                                 >
                                    <p className="text-xs text-slate-500">
                                       Mayoritas pembeli berasal dari{" "}
                                       <span
                                          className={`font-bold ${
                                             isDarkMode
                                                ? "text-white"
                                                : "text-slate-900"
                                          }`}
                                       >
                                          Jakarta (40%)
                                       </span>{" "}
                                       dan{" "}
                                       <span
                                          className={`font-bold ${
                                             isDarkMode
                                                ? "text-white"
                                                : "text-slate-900"
                                          }`}
                                       >
                                          Bandung (25%)
                                       </span>
                                       .
                                    </p>
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                  )}

                  {/* --- ADD/EDIT MODAL --- */}
                  {isProductModalOpen && (
                     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                        <div
                           className={`rounded-2xl w-full max-w-md p-6 shadow-2xl relative ${
                              isDarkMode ? "bg-slate-900" : "bg-white"
                           }`}
                        >
                           <button
                              onClick={() => setIsProductModalOpen(false)}
                              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
                           >
                              <X size={20} />
                           </button>
                           <h2
                              className={`text-xl font-bold mb-6 ${
                                 isDarkMode ? "text-white" : "text-slate-900"
                              }`}
                           >
                              {editingProduct
                                 ? "Edit Produk"
                                 : "Tambah Produk Baru"}
                           </h2>

                           <div className="space-y-4">
                              <div>
                                 <label
                                    className={`block text-sm font-bold mb-1 ${
                                       isDarkMode
                                          ? "text-slate-300"
                                          : "text-slate-700"
                                    }`}
                                 >
                                    Nama Produk
                                 </label>
                                 <input
                                    type="text"
                                    value={productForm.name}
                                    onChange={(e) =>
                                       setProductForm({
                                          ...productForm,
                                          name: e.target.value,
                                       })
                                    }
                                    className={`w-full border rounded-lg p-2.5 focus:outline-none focus:border-slate-900 ${
                                       isDarkMode
                                          ? "bg-slate-800 border-slate-700 text-white"
                                          : "bg-white border-slate-300"
                                    }`}
                                    placeholder="Contoh: Kaos Keren"
                                 />
                              </div>

                              <div className="grid grid-cols-2 gap-4">
                                 <div>
                                    <label
                                       className={`block text-sm font-bold mb-1 ${
                                          isDarkMode
                                             ? "text-slate-300"
                                             : "text-slate-700"
                                       }`}
                                    >
                                       Harga (Rp)
                                    </label>
                                    <input
                                       type="number"
                                       value={productForm.price}
                                       onChange={(e) =>
                                          setProductForm({
                                             ...productForm,
                                             price: e.target.value,
                                          })
                                       }
                                       className={`w-full border rounded-lg p-2.5 focus:outline-none focus:border-slate-900 ${
                                          isDarkMode
                                             ? "bg-slate-800 border-slate-700 text-white"
                                             : "bg-white border-slate-300"
                                       }`}
                                       placeholder="100000"
                                    />
                                 </div>
                                 <div>
                                    <label
                                       className={`block text-sm font-bold mb-1 ${
                                          isDarkMode
                                             ? "text-slate-300"
                                             : "text-slate-700"
                                       }`}
                                    >
                                       Kategori
                                    </label>
                                    <select
                                       value={productForm.category}
                                       onChange={(e) =>
                                          setProductForm({
                                             ...productForm,
                                             category: e.target.value,
                                          })
                                       }
                                       className={`w-full border rounded-lg p-2.5 focus:outline-none focus:border-slate-900 ${
                                          isDarkMode
                                             ? "bg-slate-800 border-slate-700 text-white"
                                             : "bg-white border-slate-300"
                                       }`}
                                    >
                                       <option>Apparel</option>
                                       <option>Home</option>
                                       <option>Accessories</option>
                                    </select>
                                 </div>
                              </div>

                              <div>
                                 <label
                                    className={`block text-sm font-bold mb-1 ${
                                       isDarkMode
                                          ? "text-slate-300"
                                          : "text-slate-700"
                                    }`}
                                 >
                                    URL Gambar
                                 </label>
                                 <div className="flex gap-2">
                                    <input
                                       type="text"
                                       value={productForm.image}
                                       onChange={(e) =>
                                          setProductForm({
                                             ...productForm,
                                             image: e.target.value,
                                          })
                                       }
                                       className={`w-full border rounded-lg p-2.5 focus:outline-none focus:border-slate-900 ${
                                          isDarkMode
                                             ? "bg-slate-800 border-slate-700 text-white"
                                             : "bg-white border-slate-300"
                                       }`}
                                       placeholder="https://..."
                                    />
                                 </div>
                                 <p className="text-[10px] text-slate-400 mt-1">
                                    *Biarkan kosong untuk gambar default
                                 </p>
                              </div>
                           </div>

                           <button
                              onClick={handleSaveProduct}
                              className="w-full bg-slate-900 text-white font-bold py-3 rounded-lg mt-8 hover:bg-slate-800 flex justify-center items-center gap-2"
                           >
                              <Save size={18} /> Simpan Produk
                           </button>
                        </div>
                     </div>
                  )}
               </div>
            </main>
         ) : (
            // --- CUSTOM EDITOR PAGE ---
            <main className="h-[calc(100vh-80px)] bg-slate-50 flex overflow-hidden">
               {/* LEFT: Canvas Area */}
               <div className="flex-1 relative flex items-center justify-center bg-slate-100 p-4 md:p-10 overflow-hidden">
                  <div className="absolute top-4 left-4 z-20">
                     <button
                        onClick={() => setView("home")}
                        className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow-sm text-sm font-bold hover:bg-slate-50 text-slate-700"
                     >
                        <ChevronLeft size={16} /> Kembali
                     </button>
                  </div>

                  {/* View Switcher */}
                  <div className="absolute top-4 right-4 z-20 flex bg-white rounded-lg shadow-sm p-1">
                     <button
                        onClick={() => setEditorSide("front")}
                        className={`px-4 py-2 text-xs font-bold rounded-md transition-all ${
                           editorSide === "front"
                              ? "bg-slate-900 text-white"
                              : "text-slate-500 hover:bg-slate-50"
                        }`}
                     >
                        Depan
                     </button>
                     <button
                        onClick={() => setEditorSide("back")}
                        className={`px-4 py-2 text-xs font-bold rounded-md transition-all ${
                           editorSide === "back"
                              ? "bg-slate-900 text-white"
                              : "text-slate-500 hover:bg-slate-50"
                        }`}
                     >
                        Belakang
                     </button>
                  </div>

                  {/* PRODUCT MOCKUP CONTAINER */}
                  <div className="relative w-[500px] h-[600px] transition-all duration-500">
                     <div
                        className="w-full h-full relative"
                        style={{ color: baseColor }}
                     >
                        {renderMockup()}
                        <div className="absolute inset-0 pointer-events-none opacity-20 bg-gradient-to-r from-black/20 to-transparent mix-blend-multiply"></div>
                     </div>
                     <div className="absolute top-[20%] left-[25%] w-[50%] h-[50%] border-2 border-dashed border-white/30 overflow-hidden">
                        {designLayers.map((layer) => (
                           <div
                              key={layer.id}
                              onClick={() => setActiveLayerId(layer.id)}
                              className={`absolute cursor-move select-none transition-transform ${
                                 activeLayerId === layer.id
                                    ? "ring-2 ring-blue-500 z-10"
                                    : "z-0"
                              }`}
                              style={{
                                 left: `${layer.x}%`,
                                 top: `${layer.y}%`,
                                 transform: `translate(-50%, -50%) scale(${layer.scale}) rotate(${layer.rotation}deg)`,
                                 color: layer.color,
                                 fontFamily:
                                    layer.font === "Marker"
                                       ? '"Permanent Marker", cursive'
                                       : layer.font === "Mono"
                                       ? '"Roboto Mono", monospace'
                                       : '"Inter", sans-serif',
                              }}
                           >
                              {layer.type === "text" ? (
                                 <span className="whitespace-nowrap text-2xl font-bold">
                                    {layer.content}
                                 </span>
                              ) : layer.type === "image" ? (
                                 <img
                                    src={layer.content}
                                    alt="layer"
                                    className="w-32 object-contain pointer-events-none"
                                 />
                              ) : (
                                 <div className="text-4xl">{layer.content}</div>
                              )}
                           </div>
                        ))}
                     </div>
                  </div>
               </div>

               {/* RIGHT: Tools Panel */}
               <div className="w-[360px] bg-white border-l border-slate-200 flex flex-col z-30 shadow-xl">
                  <div className="flex border-b border-slate-100">
                     {[
                        {
                           id: "settings",
                           icon: <Store size={20} />,
                           label: "Produk",
                        },
                        {
                           id: "upload",
                           icon: <ImageIcon size={20} />,
                           label: "Upload",
                        },
                        { id: "text", icon: <Type size={20} />, label: "Teks" },
                        {
                           id: "sticker",
                           icon: <Sticker size={20} />,
                           label: "Stiker",
                        },
                     ].map((tab) => (
                        <button
                           key={tab.id}
                           onClick={() => {
                              setSelectedTool(tab.id);
                              setActiveLayerId(null);
                           }}
                           className={`flex-1 py-4 flex flex-col items-center gap-1 text-xs font-bold transition-colors ${
                              selectedTool === tab.id
                                 ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/50"
                                 : "text-slate-400 hover:text-slate-600"
                           }`}
                        >
                           {tab.icon} {tab.label}
                        </button>
                     ))}
                  </div>

                  <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
                     {selectedTool === "settings" && (
                        <div className="space-y-6">
                           <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                              <div className="flex items-center gap-2 text-blue-800 font-bold mb-3">
                                 <MapPin size={18} /> Pilih Lokasi Toko
                              </div>
                              <select
                                 value={selectedStoreId}
                                 onChange={(e) =>
                                    setSelectedStoreId(e.target.value)
                                 }
                                 className="w-full p-2.5 rounded-lg border border-blue-200 text-sm font-medium focus:outline-none focus:border-blue-500"
                              >
                                 {STORES.map((s) => (
                                    <option key={s.id} value={s.id}>
                                       {s.name}
                                    </option>
                                 ))}
                              </select>
                              <div className="mt-2 text-xs text-blue-600 flex justify-between">
                                 <span>Rating: {currentStore?.rating}⭐</span>
                                 <span>Buka • 08:00 - 21:00</span>
                              </div>
                           </div>
                           <hr className="border-slate-100" />
                           <div>
                              <h4 className="font-bold text-sm mb-3 flex items-center gap-2">
                                 <Package size={16} /> Jenis Produk
                              </h4>
                              <div className="grid grid-cols-2 gap-3">
                                 {PRODUCT_TYPES.map((p) => (
                                    <div
                                       key={p.id}
                                       onClick={() =>
                                          setSelectedProductType(p.id)
                                       }
                                       className={`p-3 rounded-lg border cursor-pointer transition-all ${
                                          selectedProductType === p.id
                                             ? "border-slate-900 bg-slate-900 text-white"
                                             : "border-slate-200 hover:border-slate-400"
                                       }`}
                                    >
                                       <div className="text-sm font-bold">
                                          {p.name}
                                       </div>
                                       <div
                                          className={`text-xs mt-1 ${
                                             selectedProductType === p.id
                                                ? "text-slate-300"
                                                : "text-slate-500"
                                          }`}
                                       >
                                          {formatRupiah(p.price)}
                                       </div>
                                    </div>
                                 ))}
                              </div>
                           </div>
                           <div>
                              <h4 className="font-bold text-sm mb-3">
                                 Warna Dasar
                              </h4>
                              <div className="flex gap-3 flex-wrap">
                                 {[
                                    "#1e293b",
                                    "#ffffff",
                                    "#dc2626",
                                    "#2563eb",
                                    "#facc15",
                                    "#16a34a",
                                 ].map((c) => (
                                    <div
                                       key={c}
                                       onClick={() => setBaseColor(c)}
                                       className={`w-10 h-10 rounded-full cursor-pointer shadow-sm border border-slate-200 ${
                                          baseColor === c
                                             ? "ring-2 ring-offset-2 ring-slate-900"
                                             : ""
                                       }`}
                                       style={{ backgroundColor: c }}
                                    ></div>
                                 ))}
                              </div>
                           </div>
                        </div>
                     )}
                     {selectedTool === "upload" && (
                        <div className="space-y-6">
                           <div
                              className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:bg-slate-50 hover:border-blue-400 cursor-pointer transition-all"
                              onClick={() => triggerFileInput()}
                           >
                              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                                 <Download size={24} />
                              </div>
                              <h3 className="font-bold text-slate-700">
                                 Upload Gambar
                              </h3>
                              <p className="text-xs text-slate-400 mt-1">
                                 PNG, JPG (Maks. 10MB)
                              </p>
                              {/* Hidden file input */}
                              <input
                                 type="file"
                                 ref={fileInputRef}
                                 className="hidden"
                                 accept="image/*"
                                 onChange={handleImageUpload}
                              />
                           </div>
                           <div>
                              <h4 className="font-bold text-sm mb-3">
                                 Galeri Saya
                              </h4>
                              <div className="grid grid-cols-3 gap-2">
                                 {[1, 2, 3].map((i) => (
                                    <div
                                       key={i}
                                       className="aspect-square bg-slate-100 rounded-lg cursor-pointer hover:ring-2 ring-blue-500"
                                       onClick={() =>
                                          addLayer(
                                             "image",
                                             `https://picsum.photos/200?random=${i}`
                                          )
                                       }
                                    >
                                       <img
                                          src={`https://picsum.photos/200?random=${i}`}
                                          className="w-full h-full object-cover rounded-lg"
                                          alt="galeri"
                                       />
                                    </div>
                                 ))}
                              </div>
                           </div>
                        </div>
                     )}
                     {selectedTool === "text" && (
                        <div className="space-y-6">
                           <div className="space-y-3">
                              <input
                                 type="text"
                                 placeholder="Ketik tulisan..."
                                 className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:border-slate-900"
                                 onKeyDown={(e) =>
                                    e.key === "Enter" &&
                                    addLayer("text", e.target.value)
                                 }
                              />
                              <button
                                 className="w-full bg-slate-900 text-white py-2 rounded-lg font-bold text-sm"
                                 onClick={() =>
                                    addLayer("text", "Hello, World!")
                                 }
                              >
                                 + Tambah Teks
                              </button>
                           </div>
                           <div>
                              <h4 className="font-bold text-sm mb-3">
                                 Gaya Font
                              </h4>
                              <div className="grid grid-cols-2 gap-2">
                                 <button
                                    onClick={() =>
                                       activeLayer &&
                                       updateLayer("font", "Inter")
                                    }
                                    className="border p-2 rounded text-center font-sans hover:bg-slate-50"
                                 >
                                    Sans Serif
                                 </button>
                                 <button
                                    onClick={() =>
                                       activeLayer &&
                                       updateLayer("font", "Marker")
                                    }
                                    className="border p-2 rounded text-center font-marker hover:bg-slate-50"
                                 >
                                    Marker
                                 </button>
                                 <button
                                    onClick={() =>
                                       activeLayer &&
                                       updateLayer("font", "Mono")
                                    }
                                    className="border p-2 rounded text-center font-mono hover:bg-slate-50"
                                 >
                                    Monospace
                                 </button>
                              </div>
                           </div>
                        </div>
                     )}
                     {selectedTool === "sticker" && (
                        <div className="grid grid-cols-4 gap-4 text-2xl">
                           {[
                              "🔥",
                              "💀",
                              "❤️",
                              "⭐",
                              "⚡",
                              "🎵",
                              "🇮🇩",
                              "🚀",
                           ].map((emoji) => (
                              <button
                                 key={emoji}
                                 onClick={() => addLayer("sticker", emoji)}
                                 className="aspect-square bg-slate-50 rounded-lg hover:bg-slate-200 flex items-center justify-center transition-colors"
                              >
                                 {emoji}
                              </button>
                           ))}
                        </div>
                     )}
                     {activeLayerId && (
                        <div className="mt-8 border-t border-slate-100 pt-6">
                           <div className="flex justify-between items-center mb-4">
                              <h4 className="font-bold text-sm text-blue-600">
                                 Edit Layer
                              </h4>
                              <button
                                 onClick={removeLayer}
                                 className="text-red-500 hover:bg-red-50 p-1 rounded"
                              >
                                 <Trash2 size={16} />
                              </button>
                           </div>
                           <div className="space-y-4">
                              <div className="flex items-center gap-3">
                                 <ZoomIn size={16} className="text-slate-400" />
                                 <input
                                    type="range"
                                    min="0.5"
                                    max="2"
                                    step="0.1"
                                    value={activeLayer.scale}
                                    onChange={(e) =>
                                       updateLayer(
                                          "scale",
                                          parseFloat(e.target.value)
                                       )
                                    }
                                    className="w-full input-range"
                                 />
                              </div>
                              <div className="flex items-center gap-3">
                                 <RotateCw
                                    size={16}
                                    className="text-slate-400"
                                 />
                                 <input
                                    type="range"
                                    min="0"
                                    max="360"
                                    value={activeLayer.rotation}
                                    onChange={(e) =>
                                       updateLayer(
                                          "rotation",
                                          parseInt(e.target.value)
                                       )
                                    }
                                    className="w-full input-range"
                                 />
                              </div>
                              <div className="flex items-center gap-3">
                                 <Move size={16} className="text-slate-400" />
                                 <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={activeLayer.x}
                                    onChange={(e) =>
                                       updateLayer(
                                          "x",
                                          parseInt(e.target.value)
                                       )
                                    }
                                    className="w-full input-range"
                                 />
                              </div>
                              <div className="flex items-center gap-3">
                                 <div className="w-4" />
                                 <input
                                    type="range"
                                    min="0"
                                    max="100"
                                    value={activeLayer.y}
                                    onChange={(e) =>
                                       updateLayer(
                                          "y",
                                          parseInt(e.target.value)
                                       )
                                    }
                                    className="w-full input-range"
                                 />
                              </div>
                              {activeLayer.type === "text" && (
                                 <div>
                                    <label className="text-xs font-bold text-slate-400 mb-2 block">
                                       Warna Teks
                                    </label>
                                    <div className="flex gap-2">
                                       {[
                                          "#000000",
                                          "#ffffff",
                                          "#ef4444",
                                          "#3b82f6",
                                       ].map((c) => (
                                          <div
                                             key={c}
                                             onClick={() =>
                                                updateLayer("color", c)
                                             }
                                             className={`w-6 h-6 rounded-full cursor-pointer border border-slate-200 ${
                                                activeLayer.color === c
                                                   ? "ring-2 ring-blue-500"
                                                   : ""
                                             }`}
                                             style={{ background: c }}
                                          />
                                       ))}
                                    </div>
                                 </div>
                              )}
                           </div>
                        </div>
                     )}
                  </div>

                  <div className="p-6 border-t border-slate-200 bg-slate-50">
                     <div className="flex justify-between items-center mb-4">
                        <div className="flex flex-col">
                           <span className="text-slate-500 text-xs">
                              Total Harga
                           </span>
                           <span className="text-lg font-bold text-slate-900">
                              {formatRupiah(currentProduct?.price || 0)}
                           </span>
                        </div>
                        <div className="text-right">
                           <span className="text-slate-500 text-xs block">
                              Toko
                           </span>
                           <span className="text-xs font-bold text-blue-600 truncate max-w-[120px] block">
                              {currentStore?.name}
                           </span>
                        </div>
                     </div>
                     <button
                        onClick={() => {
                           addToCart(currentProduct || products[0]);
                           setView("home");
                        }}
                        className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-xl hover:bg-slate-800 flex items-center justify-center gap-2"
                     >
                        <ShoppingBag size={18} /> Masukkan Keranjang
                     </button>
                  </div>
               </div>
            </main>
         )}

         {/* --- FOOTER BARU (DARK BLUE) --- */}
         <footer className="bg-[#1e293b] text-white pt-16 pb-8 border-t border-slate-800">
            <div className="max-w-[1400px] mx-auto px-4">
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
                  <div>
                     <h5 className="font-bold text-lg mb-6">InkKoe Studio</h5>
                     <ul className="space-y-3 text-sm text-slate-300">
                        <li className="hover:text-white cursor-pointer">
                           Tentang InkKoe
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           Karir
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           Blog
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           Program Afiliasi
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           InkKoe B2B
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           Solusi Pemasaran
                        </li>
                     </ul>
                  </div>
                  <div>
                     <h5 className="font-bold text-lg mb-6">Beli</h5>
                     <ul className="space-y-3 text-sm text-slate-300">
                        <li className="hover:text-white cursor-pointer">
                           Produk Populer
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           InkKoe COD
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           Gratis Ongkir
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           Penawaran Spesial
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           Kupon Saya
                        </li>
                     </ul>
                  </div>
                  <div>
                     <h5 className="font-bold text-lg mb-6">Jual</h5>
                     <ul className="space-y-3 text-sm text-slate-300">
                        <li className="hover:text-white cursor-pointer">
                           Pusat Penjual
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           Daftar Jadi Penjual
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           Promo Penjual
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           Panduan Penjual
                        </li>
                     </ul>
                  </div>
                  <div>
                     <h5 className="font-bold text-lg mb-6">
                        Bantuan & Panduan
                     </h5>
                     <ul className="space-y-3 text-sm text-slate-300">
                        <li className="hover:text-white cursor-pointer">
                           InkKoe Care
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           Syarat & Ketentuan
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           Kebijakan Privasi
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           Panduan Keamanan
                        </li>
                        <li className="hover:text-white cursor-pointer">
                           Pusat Bantuan
                        </li>
                     </ul>
                  </div>
                  <div>
                     <h5 className="font-bold text-lg mb-6">
                        Download Aplikasi
                     </h5>
                     <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                           <CheckCircle size={16} className="text-green-400" />
                           <span>Diskon 70% hanya di aplikasi</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                           <CheckCircle size={16} className="text-green-400" />
                           <span>Termurah dan bisa custom</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-300">
                           <CheckCircle size={16} className="text-green-400" />
                           <span>Gratis Ongkir tanpa minimum</span>
                        </div>
                     </div>
                     <div className="flex gap-6 mt-6">
                        <a
                           href="#"
                           className="block transition-transform duration-300 ease-out hover:scale-110"
                        >
                           <img
                              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                              className="h-14 md:h-16"
                              alt="Google Play"
                           />
                        </a>

                        <a
                           href="#"
                           className="block transition-transform duration-300 ease-out hover:scale-110"
                        >
                           <img
                              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
                              className="h-14 md:h-16"
                              alt="App Store"
                           />
                        </a>
                     </div>
                  </div>
               </div>
               <div className="pt-8 border-t border-slate-700 flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="text-left">
                     <h5 className="font-bold mb-2 text-sm">Ikuti Kami</h5>
                     <div className="flex gap-4">
                        <div className="w-8 h-8 bg-white text-slate-900 rounded-full flex items-center justify-center hover:bg-slate-200 cursor-pointer">
                           <Facebook size={16} />
                        </div>
                        <div className="w-8 h-8 bg-white text-slate-900 rounded-full flex items-center justify-center hover:bg-slate-200 cursor-pointer">
                           <Instagram size={16} />
                        </div>
                        <div className="w-8 h-8 bg-white text-slate-900 rounded-full flex items-center justify-center hover:bg-slate-200 cursor-pointer">
                           <Twitter size={16} />
                        </div>
                        <div className="w-8 h-8 bg-white text-slate-900 rounded-full flex items-center justify-center hover:bg-slate-200 cursor-pointer">
                           <Youtube size={16} />
                        </div>
                     </div>
                  </div>
                  <div className="text-center md:text-right text-xs text-slate-500">
                     <p className="mb-2">
                        &copy; 2023 - {new Date().getFullYear()}, InkKoeStudio
                        Co. Indonesia. All Rights Reserved.
                     </p>
                     <div className="flex justify-center md:justify-end gap-2 items-center">
                        <span>Metode Pembayaran:</span>
                        {/* <div className="w-8 h-5 bg-slate-700 rounded">💳</div>
                        <div className="w-8 h-5 bg-slate-700 rounded">🏦</div>
                        <div className="w-8 h-5 bg-slate-700 rounded">📱</div>
                        <div className="w-8 h-5 bg-slate-700 rounded">🔗</div> */}
                        <span>💳</span>
                        <span>🏦</span>
                        <span>📱</span>
                        <span>🔗</span>
                     </div>
                  </div>
               </div>
            </div>
         </footer>

         {/* --- TOAST NOTIFICATION --- */}
         {toast && (
            <div className="fixed top-24 right-4 z-50 bg-slate-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-right duration-300">
               <CheckCircle className="text-green-400" size={24} />
               <div>
                  <h4 className="font-bold text-sm">Berhasil!</h4>
                  <p className="text-xs text-slate-300">{toast.message}</p>
               </div>
               <button
                  onClick={() => setToast(null)}
                  className="ml-4 text-slate-400 hover:text-white"
               >
                  <X size={16} />
               </button>
            </div>
         )}
      </div>
   );
}

export default App;
