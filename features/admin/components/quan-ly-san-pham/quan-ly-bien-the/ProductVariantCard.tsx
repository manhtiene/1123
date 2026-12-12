// import { useUpdateAdminProductVariant } from "@/features/admin/hooks/products/variants/useAdminProductVariants";
// import {
//   AdminProductVariant,
//   UpdateProductVariantDto,
// } from "@/features/admin/types/products/variants/adminProductVariants.types";
// import React, { useEffect, useState, useMemo } from "react";
// import { toast } from "react-toastify";
// import { X, Loader2, Save, DollarSign, Calendar, HardDrive, Percent } from "lucide-react";

// interface ProductVariantUpdateModalProps {
//   productCode: string;
//   initialVariant?: AdminProductVariant;
//   onClose: () => void;
// }

// export default function ProductVariantUpdateModal({
//   productCode,
//   initialVariant,
//   onClose,
// }: ProductVariantUpdateModalProps) {
//   const updateMutation = useUpdateAdminProductVariant(productCode);

//   const [capacity, setCapacity] = useState<string>(
//     initialVariant?.capacity || ""
//   );
//   const [duration, setDuration] = useState<number>(
//     initialVariant?.duration || 1
//   );
//   const [vndOriginal, setVndOriginal] = useState<number>(
//     initialVariant?.vndPrice.original || 0
//   );
//   const [vndDiscountPercent, setVndDiscountPercent] = useState<number>(
//     initialVariant?.vndPrice.discountPercent || 0
//   );
//   const [usdOriginal, setUsdOriginal] = useState<number>(
//     initialVariant?.usdPrice.original || 0
//   );
//   const [usdDiscountPercent, setUsdDiscountPercent] = useState<number>(
//     initialVariant?.usdPrice.discountPercent || 0
//   );
//   const [isActive, setIsActive] = useState<boolean>(
//     initialVariant?.isActive ?? true
//   );

//   // Khi initialVariant thay đổi thì set lại state
//   useEffect(() => {
//     if (initialVariant) {
//       setCapacity(initialVariant.capacity);
//       setDuration(initialVariant.duration);
//       setVndOriginal(initialVariant.vndPrice.original);
//       setVndDiscountPercent(initialVariant.vndPrice.discountPercent);
//       setUsdOriginal(initialVariant.usdPrice.original);
//       setUsdDiscountPercent(initialVariant.usdPrice.discountPercent);
//       setIsActive(initialVariant.isActive);
//     }
//   }, [initialVariant]);

//   // Tính toán giá cuối cùng
//   const vndFinal = useMemo(() => {
//     return vndOriginal * (1 - vndDiscountPercent / 100);
//   }, [vndOriginal, vndDiscountPercent]);

//   const usdFinal = useMemo(() => {
//     return usdOriginal * (1 - usdDiscountPercent / 100);
//   }, [usdOriginal, usdDiscountPercent]);

//   // Format tiền
//   const formatVND = (n: number) =>
//     n.toLocaleString("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 });
//   const formatUSD = (n: number) =>
//     n.toLocaleString("en-US", { style: "currency", currency: "USD" });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     const updateDto: UpdateProductVariantDto = {
//       code: initialVariant?.code || "",
//       capacity,
//       duration,
//       vndOriginal,
//       vndDiscountPercent,
//       usdOriginal,
//       usdDiscountPercent,
//       isActive,
//     };

//     updateMutation.mutate(updateDto, {
//       onSuccess: () => {
//         toast.success("Cập nhật biến thể thành công!");
//         onClose();
//       },
//       onError: () => {
//         toast.error("Lỗi khi cập nhật biến thể.");
//       },
//     });
//   };

//   return (
//     <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] p-3 sm:p-4">
//       <div className="bg-white rounded-lg shadow-2xl container mx-auto max-h-[100vh] flex flex-col">
//         {/* Header - Sticky */}
//         <div className="flex items-center justify-between p-4 sm:p-5 border-b bg-gradient-to-r from-blue-50 to-blue-100 rounded-t-lg sticky top-0 z-10">
//           <div>
//             <h2 className="text-lg sm:text-xl font-bold text-gray-900">
//               Cập nhật biến thể
//             </h2>
//             {initialVariant?.code && (
//               <code className="text-xs sm:text-sm text-gray-600 bg-white px-2 py-0.5 rounded mt-1 inline-block">
//                 {initialVariant.code}
//               </code>
//             )}
//           </div>
//           <button
//             onClick={onClose}
//             className="p-2 rounded-full hover:bg-white/50 transition-colors -mr-2"
//             aria-label="Đóng"
//           >
//             <X className="w-5 h-5 text-gray-600" />
//           </button>
//         </div>

//         {/* Content - Scrollable */}
//         <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
//           <div className="p-4 sm:p-6 space-y-5">
//             {/* Thông tin cơ bản */}
//             <div className="bg-gray-50 rounded-lg p-4 space-y-4">
//               <h3 className="font-semibold text-gray-900 flex items-center gap-2 text-sm sm:text-base">
//                 <HardDrive className="w-5 h-5 text-blue-600" />
//                 Thông tin cơ bản
//               </h3>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1.5">
//                     Dung lượng (GB) <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="text"
//                     value={capacity}
//                     onChange={(e) => setCapacity(e.target.value)}
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                     placeholder="VD: 128"
//                     required
//                   />
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1.5  items-center gap-1">
                 
//                     Thời hạn (ngày) <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="number"
//                     min={1}
//                     value={duration}
//                     onChange={(e) => setDuration(Number(e.target.value))}
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                     placeholder="VD: 30"
//                     required
//                   />
//                 </div>
//               </div>
//             </div>

//             {/* Giá VND */}
//             <div className="bg-green-50 rounded-lg p-4 space-y-4">
//               <h3 className="font-semibold text-gray-900 flex items-center gap-2 text-sm sm:text-base">
//                 <DollarSign className="w-5 h-5 text-green-600" />
//                 Giá tiền VND
//               </h3>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1.5">
//                     Giá gốc :<span className="text-red-500">                       {formatVND(vndOriginal)}
// </span>
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={vndOriginal}
//                     onChange={(e) => setVndOriginal(Number(e.target.value))}
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                     placeholder="VD: 500000"
//                     required
//                   />
                
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1.5  items-center gap-1">
//                     Giảm giá (%) <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={100}
//                     value={vndDiscountPercent}
//                     onChange={(e) => setVndDiscountPercent(Number(e.target.value))}
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
//                     placeholder="VD: 10"
//                     required
//                     step="any"
//                   />
//                 </div>
//               </div>

//             {/* Giá cuối VND */}
// {vndDiscountPercent > 0 && (
//   <div className="flex items-center justify-center mt-3">
//     <div className="bg-white rounded-lg p-3 border-l-4 border-green-500 flex items-center gap-3 whitespace-nowrap">
//       <p className="text-xs text-gray-600">Giá sau giảm</p>
//       <p className="text-lg font-bold text-green-600">{formatVND(vndFinal)}</p>
//       <p className="text-xs text-gray-500 line-through">{formatVND(vndOriginal)}</p>
//     </div>
//   </div>
// )}

//             </div>

//             {/* Giá USD */}
//             <div className="bg-blue-50 rounded-lg p-4 space-y-4">
//               <h3 className="font-semibold text-gray-900 flex items-center gap-2 text-sm sm:text-base">
//                 <DollarSign className="w-5 h-5 text-blue-600" />
//                 Giá tiền USD
//               </h3>

//               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1.5">
//                     Giá gốc :  <span className="text-red-500">       {formatUSD(usdOriginal)}</span>
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     value={usdOriginal}
//                     onChange={(e) => setUsdOriginal(Number(e.target.value))}
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                     placeholder="VD: 25"
//                     required
//                     step="any"
//                   />
              
//                 </div>

//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1.5  items-center gap-1">
//                     Giảm giá (%) <span className="text-red-500">*</span>
//                   </label>
//                   <input
//                     type="number"
//                     min={0}
//                     max={100}
//                     value={usdDiscountPercent}
//                     onChange={(e) => setUsdDiscountPercent(Number(e.target.value))}
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                     placeholder="VD: 10"
//                     required
//                     step="any"
//                   />
//                 </div>
//               </div>

//               {/* Giá cuối USD */}
//              {usdDiscountPercent > 0 && (
//   <div className="flex items-center justify-center mt-3">
//     <div className="bg-white rounded-lg p-3 border-l-4 border-blue-500 flex items-center gap-3 whitespace-nowrap">
//       <p className="text-xs text-gray-600">Giá sau giảm</p>
//       <p className="text-lg font-bold text-blue-600">{formatUSD(usdFinal)}</p>
//       <p className="text-xs text-gray-500 line-through">{formatUSD(usdOriginal)}</p>
//     </div>
//   </div>
// )}
//             </div>

//             {/* Trạng thái */}
//             <div className="bg-gray-50 rounded-lg p-4">
//               <label className="flex items-center gap-3 cursor-pointer group">
//                 <div className="relative">
//                   <input
//                     type="checkbox"
//                     checked={isActive}
//                     onChange={() => setIsActive(!isActive)}
//                     className="sr-only peer"
//                     id="activeCheckbox"
//                   />
//                   <div className="w-11 h-6 bg-gray-300 rounded-full peer peer-checked:bg-green-500 transition-colors"></div>
//                   <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-5"></div>
//                 </div>
//                 <div>
//                   <span className="font-medium text-gray-900 text-sm sm:text-base">
//                     Trạng thái hoạt động
//                   </span>
//                   <p className="text-xs text-gray-500 mt-0.5">
//                     {isActive ? "Biến thể đang được kích hoạt" : "Biến thể đang bị tắt"}
//                   </p>
//                 </div>
//               </label>
//             </div>
//           </div>
//         </form>

//         {/* Footer - Sticky */}
//         <div className="border-t bg-white p-4 sm:p-5 rounded-b-lg sticky bottom-0">
//           <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
//             <button
//               type="button"
//               onClick={onClose}
//               disabled={updateMutation.status === "pending"}
//               className="w-full sm:w-auto px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               Hủy
//             </button>
//             <button
//               type="submit"
//               onClick={handleSubmit}
//               disabled={updateMutation.status === "pending"}
//               className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
//             >
//               {updateMutation.status === "pending" ? (
//                 <>
//                   <Loader2 className="w-4 h-4 animate-spin" />
//                   Đang cập nhật...
//                 </>
//               ) : (
//                 <>
//                   <Save className="w-4 h-4" />
//                   Cập nhật
//                 </>
//               )}
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useUpdateAdminProductVariant } from "@/features/admin/hooks/products/variants/useAdminProductVariants";
import {
  AdminProductVariant,
  UpdateProductVariantDto,
} from "@/features/admin/types/products/variants/adminProductVariants.types";
import React, { useEffect, useState, useMemo } from "react";
import { toast } from "react-toastify";
import { X, Loader2, Save, DollarSign, HardDrive } from "lucide-react";

interface ProductVariantUpdateModalProps {
  productCode: string;
  initialVariant?: AdminProductVariant;
  onClose: () => void;
}

export default function ProductVariantUpdateModal({
  productCode,
  initialVariant,
  onClose,
}: ProductVariantUpdateModalProps) {
  const updateMutation = useUpdateAdminProductVariant(productCode);

  const [capacity, setCapacity] = useState<string>(initialVariant?.capacity || "");
  const [duration, setDuration] = useState<number>(initialVariant?.duration || 1);
  const [vndOriginal, setVndOriginal] = useState<number>(initialVariant?.vndPrice.original || 0);
  const [vndDiscountPercent, setVndDiscountPercent] = useState<number>(initialVariant?.vndPrice.discountPercent || 0);
  const [usdOriginal, setUsdOriginal] = useState<number>(initialVariant?.usdPrice.original || 0);
  const [usdDiscountPercent, setUsdDiscountPercent] = useState<number>(initialVariant?.usdPrice.discountPercent || 0);
  const [isActive, setIsActive] = useState<boolean>(initialVariant?.isActive ?? true);

  useEffect(() => {
    if (initialVariant) {
      setCapacity(initialVariant.capacity);
      setDuration(initialVariant.duration);
      setVndOriginal(initialVariant.vndPrice.original);
      setVndDiscountPercent(initialVariant.vndPrice.discountPercent);
      setUsdOriginal(initialVariant.usdPrice.original);
      setUsdDiscountPercent(initialVariant.usdPrice.discountPercent);
      setIsActive(initialVariant.isActive);
    }
  }, [initialVariant]);

  const vndFinal = useMemo(() => vndOriginal * (1 - vndDiscountPercent / 100), [vndOriginal, vndDiscountPercent]);
  const usdFinal = useMemo(() => usdOriginal * (1 - usdDiscountPercent / 100), [usdOriginal, usdDiscountPercent]);

  const formatVND = (n: number) =>
    n.toLocaleString("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 });
  const formatUSD = (n: number) =>
    n.toLocaleString("en-US", { style: "currency", currency: "USD" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const updateDto: UpdateProductVariantDto = {
      code: initialVariant?.code || "",
      capacity,
      duration,
      vndOriginal,
      vndDiscountPercent,
      usdOriginal,
      usdDiscountPercent,
      isActive,
    };

    updateMutation.mutate(updateDto, {
      onSuccess: () => {
        toast.success("Cập nhật biến thể thành công!");
        onClose();
      },
      onError: () => {
        toast.error("Lỗi khi cập nhật biến thể.");
      },
    });
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] ">
      <div className="bg-white rounded-lg shadow-2xl container mx-auto max-h-[100vh] flex flex-col">
        {/* Header - Sticky */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b bg-gradient-to-r from-blue-50 to-blue-100   ">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">Cập nhật biến thể</h2>
            {initialVariant?.code && (
              <code className="text-xs sm:text-sm text-gray-600 bg-white px-2 py-0.5 rounded mt-1 inline-block">
                {initialVariant.code}
              </code>
            )}
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/50 transition-colors -mr-2" aria-label="Đóng">
            <X className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {/* Content - Scrollable */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
          <div className="p-4 sm:p-6 space-y-5">
            {/* Thông tin cơ bản */}
            <div className="bg-gray-50 rounded-lg p-4 space-y-4">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2 text-sm sm:text-base">
                <HardDrive className="w-5 h-5 text-blue-600" /> Thông tin cơ bản
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Dung lượng (GB) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={capacity}
                    onChange={(e) => setCapacity(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="VD: 128"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Thời hạn (ngày) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="VD: 30"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Giá VND */}
            <div className="bg-green-50 rounded-lg p-4 space-y-4">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2 text-sm sm:text-base">
                <DollarSign className="w-5 h-5 text-green-600" /> Giá tiền VND
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Giá gốc: <span className="text-red-500">{formatVND(vndOriginal)}</span>
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={vndOriginal}
                    onChange={(e) => setVndOriginal(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="VD: 500000"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Giảm giá (%) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={vndDiscountPercent}
                    onChange={(e) => setVndDiscountPercent(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="VD: 10"
                    required
                    step="any"
                  />
                </div>
              </div>

              {vndDiscountPercent > 0 && (
                <div className="flex items-center justify-center mt-3">
                  <div className="bg-white rounded-lg p-3 border-l-4 border-green-500 flex items-center gap-3 whitespace-nowrap">
                    <p className="text-xs text-gray-600">Giá sau giảm</p>
                    <p className="text-lg font-bold text-green-600">{formatVND(vndFinal)}</p>
                    <p className="text-xs text-gray-500 line-through">{formatVND(vndOriginal)}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Giá USD */}
            <div className="bg-blue-50 rounded-lg p-4 space-y-4">
              <h3 className="font-semibold text-gray-900 flex items-center gap-2 text-sm sm:text-base">
                <DollarSign className="w-5 h-5 text-blue-600" /> Giá tiền USD
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Giá gốc: <span className="text-red-500">{formatUSD(usdOriginal)}</span>
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={usdOriginal}
                    onChange={(e) => setUsdOriginal(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="VD: 25"
                    required
                    step="any"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Giảm giá (%) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={usdDiscountPercent}
                    onChange={(e) => setUsdDiscountPercent(Number(e.target.value))}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="VD: 10"
                    required
                    step="any"
                  />
                </div>
              </div>

              {usdDiscountPercent > 0 && (
                <div className="flex items-center justify-center mt-3">
                  <div className="bg-white rounded-lg p-3 border-l-4 border-blue-500 flex items-center gap-3 whitespace-nowrap">
                    <p className="text-xs text-gray-600">Giá sau giảm</p>
                    <p className="text-lg font-bold text-blue-600">{formatUSD(usdFinal)}</p>
                    <p className="text-xs text-gray-500 line-through">{formatUSD(usdOriginal)}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Trạng thái */}
            <div className="bg-gray-50 rounded-lg p-4">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={() => setIsActive(!isActive)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-green-500 transition-colors"></div>
                  <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-5"></div>
                </div>
                <div>
                  <span className="font-medium text-gray-900 text-sm sm:text-base">Trạng thái hoạt động</span>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {isActive ? "Biến thể đang được kích hoạt" : "Biến thể đang bị tắt"}
                  </p>
                </div>
              </label>
            </div>
          </div>

          {/* Footer - Không sticky nữa */}
          <div className="border-t bg-white p-4 sm:p-5 rounded-b-lg mt-4">
            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                disabled={updateMutation.status === "pending"}
                className="w-full sm:w-auto px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Hủy
              </button>
              <button
                type="submit"
                onClick={handleSubmit}
                disabled={updateMutation.status === "pending"}
                className="w-full sm:w-auto px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center gap-2"
              >
                {updateMutation.status === "pending" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Đang cập nhật...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    Cập nhật
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
