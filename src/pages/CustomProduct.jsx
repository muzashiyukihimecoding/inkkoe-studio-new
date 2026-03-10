import React, { useState, useRef } from "react";
import {
   Upload,
   X,
   Move,
   Maximize,
   RotateCcw,
   ShoppingBag,
   Download,
   Image as ImageIcon,
} from "lucide-react";

const ProductCustomizer = () => {
   // State untuk Produk
   const [productColor, setProductColor] = useState("#1f2937"); // Default dark gray

   // State untuk Gambar Custom (Logo)
   const [customImage, setCustomImage] = useState(null);
   const [imagePos, setImagePos] = useState({ x: 50, y: 30 }); // Persentase posisi
   const [imageScale, setImageScale] = useState(1);
   const [imageRotation, setImageRotation] = useState(0);

   // Referensi untuk input file
   const fileInputRef = useRef(null);

   // --- LOGIC UTAMA UPLOAD GAMBAR DARI LOKAL ---
   const handleImageUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
         const reader = new FileReader();

         // Saat file selesai dibaca, simpan hasilnya (base64 string) ke state
         reader.onload = (event) => {
            setCustomImage(event.target.result);
            // Reset posisi ke tengah saat gambar baru masuk
            setImagePos({ x: 50, y: 30 });
            setImageScale(1);
         };

         // Baca file sebagai Data URL
         reader.readAsDataURL(file);
      }
   };

   const triggerFileInput = () => {
      fileInputRef.current.click();
   };

   const removeImage = () => {
      setCustomImage(null);
      if (fileInputRef.current) {
         fileInputRef.current.value = ""; // Reset input file
      }
   };

   // Helper untuk mengubah posisi
   const handlePositionChange = (axis, value) => {
      setImagePos((prev) => ({ ...prev, [axis]: value }));
   };

   return (
      <div className="min-h-screen bg-gray-50 font-sans text-slate-800 p-4 md:p-8">
         {/* Header */}
         <header className="max-w-6xl mx-auto mb-8 flex justify-between items-center">
            <div className="flex items-center gap-2">
               <div className="bg-indigo-600 p-2 rounded-lg">
                  <ShoppingBag className="w-6 h-6 text-white" />
               </div>
               <h1 className="text-2xl font-bold text-gray-900">
                  Custom Studio
               </h1>
            </div>
            <a href="">
               <button className="px-4 py-2 bg-white border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 transition shadow-sm">
                  Kembali ke Toko
               </button>
            </a>
         </header>

         <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* KOLOM KIRI: PREVIEW PRODUK */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-200 p-8 flex flex-col items-center justify-center relative overflow-hidden min-h-[500px]">
               <div className="relative w-full max-w-md aspect-[3/4] flex items-center justify-center">
                  {/* SVG Kaos sebagai Base Product */}
                  <svg
                     viewBox="0 0 512 512"
                     className="w-full h-full drop-shadow-xl transition-colors duration-300 ease-in-out"
                     style={{ color: productColor }}
                  >
                     <path
                        fill="currentColor"
                        d="M378.5,64.5c-16.8,19.2-36.5,33.4-59.3,42.5c-4.3,1.7-8.9,1.1-12.7-1.7c-13.6-10.1-30.5-16.1-48.8-16.1
                c-18.4,0-35.4,6.1-49,16.3c-3.8,2.8-8.4,3.3-12.6,1.5c-22.7-9.4-42.3-23.8-59-43.1c-2.4-2.8-6.1-3.9-9.6-2.8L35,89.2
                c-5.8,1.9-8.4,8.5-5.5,13.9l36.5,68.4c2,3.8,6.1,6.1,10.4,5.9l19.2-1.1v246.3c0,11.5,9.4,20.9,20.9,20.9h279.1
                c11.5,0,20.9-9.4,20.9-20.9V176l18.8,1.1c4.3,0.3,8.5-1.9,10.5-5.8l36.8-68.1c2.9-5.4,0.4-12.1-5.4-14L388,61.6
                C384.6,60.5,380.8,61.7,378.5,64.5z"
                     />
                  </svg>

                  {/* AREA GAMBAR CUSTOM (Overlay) */}
                  <div
                     className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden"
                     style={{
                        // Masking kasar agar gambar tidak keluar dari area badan kaos (opsional, disederhanakan)
                        clipPath: "inset(15% 20% 15% 20%)",
                     }}
                  >
                     {customImage && (
                        <div
                           className="absolute transform -translate-x-1/2 -translate-y-1/2 origin-center"
                           style={{
                              left: `${imagePos.x}%`,
                              top: `${imagePos.y}%`,
                              width: "150px", // Base width container
                           }}
                        >
                           <img
                              src={customImage}
                              alt="Custom Upload"
                              className="w-full h-auto object-contain drop-shadow-md filter mix-blend-multiply opacity-90"
                              style={{
                                 transform: `scale(${imageScale}) rotate(${imageRotation}deg)`,
                              }}
                           />
                           {/* Visual Guide Box (hanya visual) */}
                           <div
                              className="absolute inset-0 border-2 border-indigo-400 border-dashed rounded opacity-50 pointer-events-none w-full h-full"
                              style={{
                                 transform: `scale(${imageScale}) rotate(${imageRotation}deg)`,
                              }}
                           ></div>
                        </div>
                     )}
                  </div>

                  {/* Placeholder Text jika belum ada gambar */}
                  {!customImage && (
                     <div className="absolute top-[30%] left-1/2 transform -translate-x-1/2 text-center pointer-events-none opacity-40 mix-blend-screen text-white">
                        <p className="text-sm font-bold uppercase tracking-widest">
                           Area Desain
                        </p>
                     </div>
                  )}
               </div>

               <div className="absolute bottom-4 left-0 w-full text-center">
                  <p className="text-gray-400 text-xs">
                     Preview Tampilan Depan
                  </p>
               </div>
            </div>

            {/* KOLOM KANAN: KONTROL */}
            <div className="space-y-6">
               {/* 1. Panel Upload */}
               <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                     <ImageIcon className="w-5 h-5 text-indigo-600" />
                     Upload Desain
                  </h3>

                  {/* Hidden Input File */}
                  <input
                     type="file"
                     ref={fileInputRef}
                     onChange={handleImageUpload}
                     accept="image/*"
                     className="hidden"
                  />

                  {!customImage ? (
                     <button
                        onClick={triggerFileInput}
                        className="w-full border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center gap-3 text-gray-500 hover:border-indigo-500 hover:bg-indigo-50 hover:text-indigo-600 transition group"
                     >
                        <div className="p-3 bg-gray-100 rounded-full group-hover:bg-indigo-100 transition">
                           <Upload className="w-6 h-6" />
                        </div>
                        <div className="text-center">
                           <span className="font-semibold text-sm block">
                              Klik untuk Upload
                           </span>
                           <span className="text-xs text-gray-400">
                              JPG, PNG, atau GIF (Max 5MB)
                           </span>
                        </div>
                     </button>
                  ) : (
                     <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg border border-gray-200">
                        <img
                           src={customImage}
                           alt="Preview"
                           className="w-12 h-12 object-cover rounded bg-white shadow-sm"
                        />
                        <div className="flex-1 min-w-0">
                           <p className="text-sm font-medium text-gray-900 truncate">
                              Gambar Berhasil Dimuat
                           </p>
                           <button
                              onClick={triggerFileInput}
                              className="text-xs text-indigo-600 hover:underline"
                           >
                              Ganti Gambar
                           </button>
                        </div>
                        <button
                           onClick={removeImage}
                           className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition"
                           title="Hapus Gambar"
                        >
                           <X className="w-5 h-5" />
                        </button>
                     </div>
                  )}
               </div>

               {/* 2. Panel Editor (Hanya muncul jika ada gambar) */}
               {customImage && (
                  <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 animate-fade-in">
                     <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <Move className="w-5 h-5 text-indigo-600" />
                        Atur Posisi & Ukuran
                     </h3>

                     <div className="space-y-5">
                        {/* Scale */}
                        <div>
                           <div className="flex justify-between mb-1">
                              <label className="text-xs font-semibold text-gray-500 uppercase">
                                 Ukuran (Zoom)
                              </label>
                              <span className="text-xs text-indigo-600 font-bold">
                                 {Math.round(imageScale * 100)}%
                              </span>
                           </div>
                           <div className="flex items-center gap-3">
                              <Maximize className="w-4 h-4 text-gray-400" />
                              <input
                                 type="range"
                                 min="0.5"
                                 max="2.5"
                                 step="0.1"
                                 value={imageScale}
                                 onChange={(e) =>
                                    setImageScale(parseFloat(e.target.value))
                                 }
                                 className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                              />
                           </div>
                        </div>

                        {/* Posisi Y (Vertikal) */}
                        <div>
                           <div className="flex justify-between mb-1">
                              <label className="text-xs font-semibold text-gray-500 uppercase">
                                 Posisi Vertikal
                              </label>
                           </div>
                           <input
                              type="range"
                              min="10"
                              max="60"
                              step="1"
                              value={imagePos.y}
                              onChange={(e) =>
                                 handlePositionChange(
                                    "y",
                                    parseFloat(e.target.value)
                                 )
                              }
                              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                           />
                        </div>

                        {/* Posisi X (Horizontal) */}
                        <div>
                           <div className="flex justify-between mb-1">
                              <label className="text-xs font-semibold text-gray-500 uppercase">
                                 Posisi Horizontal
                              </label>
                           </div>
                           <input
                              type="range"
                              min="30"
                              max="70"
                              step="1"
                              value={imagePos.x}
                              onChange={(e) =>
                                 handlePositionChange(
                                    "x",
                                    parseFloat(e.target.value)
                                 )
                              }
                              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                           />
                        </div>

                        {/* Rotasi */}
                        <div>
                           <div className="flex justify-between mb-1">
                              <label className="text-xs font-semibold text-gray-500 uppercase">
                                 Rotasi
                              </label>
                              <span className="text-xs text-indigo-600 font-bold">
                                 {imageRotation}°
                              </span>
                           </div>
                           <div className="flex items-center gap-3">
                              <RotateCcw className="w-4 h-4 text-gray-400" />
                              <input
                                 type="range"
                                 min="-180"
                                 max="180"
                                 step="5"
                                 value={imageRotation}
                                 onChange={(e) =>
                                    setImageRotation(parseInt(e.target.value))
                                 }
                                 className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                              />
                           </div>
                        </div>
                     </div>
                  </div>
               )}

               {/* 3. Panel Warna Produk */}
               <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-4">
                     Warna Produk
                  </h3>
                  <div className="flex flex-wrap gap-3">
                     {[
                        { name: "Hitam", hex: "#1f2937" },
                        { name: "Putih", hex: "#f9fafb" },
                        { name: "Merah", hex: "#ef4444" },
                        { name: "Navy", hex: "#1e3a8a" },
                        { name: "Hijau", hex: "#10b981" },
                        { name: "Kuning", hex: "#f59e0b" },
                     ].map((color) => (
                        <button
                           key={color.name}
                           onClick={() => setProductColor(color.hex)}
                           className={`w-10 h-10 rounded-full border-2 shadow-sm transition-transform hover:scale-110 focus:outline-none ${
                              productColor === color.hex
                                 ? "border-indigo-600 scale-110 ring-2 ring-indigo-200"
                                 : "border-gray-200"
                           }`}
                           style={{ backgroundColor: color.hex }}
                           title={color.name}
                        />
                     ))}
                  </div>
               </div>

               {/* Action Button */}
               <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 transition-all active:scale-95">
                  <Download className="w-5 h-5" />
                  Simpan Desain
               </button>
            </div>
         </div>

         <style jsx>{`
            .animate-fade-in {
               animation: fadeIn 0.3s ease-out forwards;
            }
            @keyframes fadeIn {
               from {
                  opacity: 0;
                  transform: translateY(10px);
               }
               to {
                  opacity: 1;
                  transform: translateY(0);
               }
            }
         `}</style>
      </div>
   );
};

export default ProductCustomizer;
