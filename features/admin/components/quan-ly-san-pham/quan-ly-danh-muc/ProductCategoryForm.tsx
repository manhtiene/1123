// //fix UI 21/11/2025
// import {
//   useCreateAdminProductCategory,
//   useUpdateAdminProductCategory,
// } from "@/features/admin/hooks/products/categories/useAdminProductsCategories";
// import { X, Plus, Check } from "lucide-react";
// import {
//   AdminProductCategory,
//   CONTINENTS,
//   CreateProductCategoryDto,
//   ProductCategoryType,
// } from "@/features/admin/types/products/categories/adminProductCategories.types";
// import { Dialog, Transition } from "@headlessui/react";
// import { Fragment, useState } from "react";

// type Props = {
//   initialValues: AdminProductCategory | null;
//   onClose: () => void;
// };

// export default function ProductCategoryForm({ initialValues, onClose }: Props) {
//   const isEdit = !!initialValues;

//   const createMutation = useCreateAdminProductCategory();
//   const updateMutation = useUpdateAdminProductCategory();

//   const [form, setForm] = useState<
//     CreateProductCategoryDto & { isActive?: boolean }
//   >({
//     networkName: initialValues?.networkName || [{ vi: "", en: "" }],
//     continent: initialValues?.continent
//       ? initialValues.continent.map((c) =>
//           c.vi === "Châu Á"
//             ? "ASIA"
//             : c.vi === "Châu Âu"
//             ? "EUROPE"
//             : c.vi === "Bắc Mỹ"
//             ? "NORTH_AMERICA"
//             : c.vi === "Nam Mỹ"
//             ? "SOUTH_AMERICA"
//             : c.vi === "Châu Phi"
//             ? "AFRICA"
//             : c.vi === "Châu Úc"
//             ? "AUSTRALIA"
//             : "ANTARCTICA"
//         )
//       : [],
//     country: initialValues?.country || [{ vi: "", en: "" }],
//     type: initialValues?.type || ProductCategoryType.ESIM,
//     isActive: initialValues?.isActive ?? true,
//   });

//   const [isOpen, setIsOpen] = useState(true);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (isEdit) {
//       updateMutation.mutate({
//         code: initialValues!.code,
//         dto: { ...form },
//       });
//     } else {
//       createMutation.mutate(form);
//     }
//     onClose();
//   };

//   return (
//     <Transition appear show={isOpen} as={Fragment}>
//       <Dialog
//         as="div"
//         className="relative z-50"
//         onClose={() => {
//           setIsOpen(false);
//           onClose();
//         }}
//       >
//         <Transition.Child
//           as={Fragment}
//           enter="ease-out duration-300"
//           enterFrom="opacity-0"
//           enterTo="opacity-100"
//           leave="ease-in duration-200"
//           leaveFrom="opacity-100"
//           leaveTo="opacity-0"
//         >
//           <div className="fixed inset-0 bg-black bg-opacity-50" />
//         </Transition.Child>

//         <div className="fixed inset-0 overflow-y-auto">
//           <div className="flex min-h-full items-center justify-center ">
//             <Transition.Child
//               as={Fragment}
//               enter="ease-out duration-300"
//               enterFrom="opacity-0 scale-95"
//               enterTo="opacity-100 scale-100"
//               leave="ease-in duration-200"
//               leaveFrom="opacity-100 scale-100"
//               leaveTo="opacity-0 scale-95"
//             >
//               <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded bg-white p-6 text-left align-middle shadow-xl transition-all">
//                            <div className="flex items-center justify-between mb-4">
//                     <h3 className="text-lg font-semibold">
//                       {" "}
//                       {isEdit ? "Sửa danh mục" : "Tạo danh mục mới"}
//                     </h3>

//                     <button
//                       onClick={() => {
//                         setIsOpen(false);
//                         onClose();
//                       }}
//                       className="p-2 rounded hover:bg-gray-100 transition-colors"
//                     >
//                       <X className="w-6 h-6 text-red-600" />
//                     </button>
//                   </div>
//                 <form onSubmit={handleSubmit} >
       

//                   <div>
//                     <label className="block mb-1">Loại danh mục</label>
//                     <select
//                       className="border px-2 py-1 w-full"
//                       value={form.type}
//                       onChange={(e) =>
//                         setForm((prev) => ({
//                           ...prev,
//                           type: e.target.value as ProductCategoryType,
//                         }))
//                       }
//                     >
//                       <option value={ProductCategoryType.ESIM}>eSim</option>
//                       <option value={ProductCategoryType.PHYSICAL}>
//                         Physical
//                       </option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="block mb-1">Châu lục</label>
//                     <select
//                       multiple
//                       className="border px-2 py-1 w-full"
//                       value={form.continent}
//                       onChange={(e) => {
//                         const selectedOptions = Array.from(
//                           e.target.selectedOptions
//                         ).map((option) => option.value);
//                         setForm((prev) => ({
//                           ...prev,
//                           continent: selectedOptions as any,
//                         }));
//                       }}
//                     >
//                       {Object.entries(CONTINENTS).map(([key, value]) => (
//                         <option key={key} value={key}>
//                           {value.vi}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   {form.type && form.continent.length > 0 && (
//                     <>
//                       {/* Quốc gia: nhập nhiều dòng, mỗi dòng là object {vi, en} */}
//                       <div>
//                         <label className="block mb-1">Quốc gia</label>
//                         {form.country.map((c, idx) => (
//                           <div key={idx} className="flex space-x-2 mb-1">
//                             <input
//                               className="border px-2 py-1 flex-1"
//                               placeholder="VI"
//                               value={c.vi}
//                               onChange={(e) =>
//                                 setForm((prev) => {
//                                   const newCountry = [...prev.country];
//                                   newCountry[idx].vi = e.target.value;
//                                   return { ...prev, country: newCountry };
//                                 })
//                               }
//                             />
//                             <input
//                               className="border px-2 py-1 flex-1"
//                               placeholder="EN"
//                               value={c.en}
//                               onChange={(e) =>
//                                 setForm((prev) => {
//                                   const newCountry = [...prev.country];
//                                   newCountry[idx].en = e.target.value;
//                                   return { ...prev, country: newCountry };
//                                 })
//                               }
//                             />
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 setForm((prev) => ({
//                                   ...prev,
//                                   country: prev.country.filter(
//                                     (_, i) => i !== idx
//                                   ),
//                                 }))
//                               }
//                               className="text-red-500"
//                             >
//                               <X className="w-4 h-4" />
//                             </button>
//                           </div>
//                         ))}
//                         <button
//                           type="button"
//                           onClick={() =>
//                             setForm((prev) => ({
//                               ...prev,
//                               country: [...prev.country, { vi: "", en: "" }],
//                             }))
//                           }
//                           className="text-blue-500 text-sm flex items-center gap-1"
//                         >
//                           <Plus className="w-4 h-4" /> Thêm quốc gia
//                         </button>
//                       </div>

//                       {/* Nhà mạng: nhập nhiều dòng, mỗi dòng là object {vi, en} */}
//                       <div>
//                         <label className="block mb-1">Nhà mạng</label>
//                         {form.networkName.map((n, idx) => (
//                           <div key={idx} className="flex space-x-2 mb-1">
//                             <input
//                               className="border px-2 py-1 flex-1"
//                               placeholder="VI"
//                               value={n.vi}
//                               onChange={(e) =>
//                                 setForm((prev) => {
//                                   const newNetwork = [...prev.networkName];
//                                   newNetwork[idx].vi = e.target.value;
//                                   return { ...prev, networkName: newNetwork };
//                                 })
//                               }
//                             />
//                             <input
//                               className="border px-2 py-1 flex-1"
//                               placeholder="EN"
//                               value={n.en}
//                               onChange={(e) =>
//                                 setForm((prev) => {
//                                   const newNetwork = [...prev.networkName];
//                                   newNetwork[idx].en = e.target.value;
//                                   return { ...prev, networkName: newNetwork };
//                                 })
//                               }
//                             />
//                             <button
//                               type="button"
//                               onClick={() =>
//                                 setForm((prev) => ({
//                                   ...prev,
//                                   networkName: prev.networkName.filter(
//                                     (_, i) => i !== idx
//                                   ),
//                                 }))
//                               }
//                               className="text-red-500"
//                             >
//                               <X className="w-4 h-4" />
//                             </button>
//                           </div>
//                         ))}
//                         <button
//                           type="button"
//                           onClick={() =>
//                             setForm((prev) => ({
//                               ...prev,
//                               networkName: [
//                                 ...prev.networkName,
//                                 { vi: "", en: "" },
//                               ],
//                             }))
//                           }
//                           className="text-blue-500 text-sm flex items-center gap-1"
//                         >
//                           <Plus className="w-4 h-4" /> Thêm nhà mạng
//                         </button>
//                       </div>
//                     </>
//                   )}

//                   {isEdit && (
//                     <div>
//                       <label className="flex items-center space-x-2">
//                         <input
//                           type="checkbox"
//                           checked={form.isActive}
//                           onChange={(e) =>
//                             setForm((prev) => ({
//                               ...prev,
//                               isActive: e.target.checked,
//                             }))
//                           }
//                         />
//                         <span>Hoạt động</span>
//                       </label>
//                     </div>
//                   )}

//                   <div className="flex justify-end space-x-2">
//                     <button
//                       type="button"
//                       className="px-4 py-2 border rounded"
//                       onClick={() => {
//                         setIsOpen(false);
//                         onClose();
//                       }}
//                     >
//                       Huỷ
//                     </button>
//                     <button
//                       type="submit"
//                       className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center gap-2"
//                     >
//                       <Check className="w-4 h-4" /> Lưu
//                     </button>
//                   </div>
//                 </form>
//               </Dialog.Panel>
//             </Transition.Child>
//           </div>
//         </div>
//       </Dialog>
//     </Transition>
//   );
// }


//frontend/features/admin/components/quan-ly-san-pham/quan-ly-danh-muc/ProductCategoryForm.tsx

//fix UI 21/11/2025 - Optimized for all devices
import {
  useCreateAdminProductCategory,
  useUpdateAdminProductCategory,
} from "@/features/admin/hooks/products/categories/useAdminProductsCategories";
import { X, Plus, Check, Trash2 } from "lucide-react";
import {
  AdminProductCategory,
  CONTINENTS,
  CreateProductCategoryDto,
  ProductCategoryType,
} from "@/features/admin/types/products/categories/adminProductCategories.types";
import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";

type Props = {
  initialValues: AdminProductCategory | null;
  onClose: () => void;
};

export default function ProductCategoryForm({ initialValues, onClose }: Props) {
  const isEdit = !!initialValues;

  const createMutation = useCreateAdminProductCategory();
  const updateMutation = useUpdateAdminProductCategory();

  const [form, setForm] = useState<
    CreateProductCategoryDto & { isActive?: boolean }
  >({
    networkName: initialValues?.networkName || [{ vi: "", en: "" }],
    continent: initialValues?.continent
      ? initialValues.continent.map((c) =>
          c.vi === "Châu Á"
            ? "ASIA"
            : c.vi === "Châu Âu"
            ? "EUROPE"
            : c.vi === "Bắc Mỹ"
            ? "NORTH_AMERICA"
            : c.vi === "Nam Mỹ"
            ? "SOUTH_AMERICA"
            : c.vi === "Châu Phi"
            ? "AFRICA"
            : c.vi === "Châu Úc"
            ? "AUSTRALIA"
            : "ANTARCTICA"
        )
      : [],
    country: initialValues?.country || [{ vi: "", en: "" }],
    type: initialValues?.type || ProductCategoryType.ESIM,
    isActive: initialValues?.isActive ?? true,
  });

  const [isOpen, setIsOpen] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isEdit) {
      updateMutation.mutate({
        code: initialValues!.code,
        dto: { ...form },
      });
    } else {
      createMutation.mutate(form);
    }
    onClose();
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog
        as="div"
        className="relative z-50"
        onClose={() => {
          setIsOpen(false);
          onClose();
        }}
      >
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-50" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-lg bg-white shadow-2xl transition-all flex flex-col max-h-[100vh]">
                {/* Header - Fixed */}
                <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 flex-shrink-0 bg-white sticky top-0 z-10">
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800">
                    {isEdit ? "Sửa danh mục" : "Tạo danh mục mới"}
                  </h3>
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      onClose();
                    }}
                    className="p-1.5 sm:p-2 rounded-lg hover:bg-red-50 transition-colors flex-shrink-0"
                    aria-label="Đóng"
                  >
                    <X className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
                  </button>
                </div>

                {/* Content - Scrollable */}
                <div className="overflow-y-auto flex-1 p-4 sm:p-6">
                  <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                    {/* Loại danh mục */}
                    <div>
                      <label className="block mb-2 text-sm font-medium text-gray-700">
                        Loại danh mục <span className="text-red-500">*</span>
                      </label>
                      <select
                        className="w-full border border-gray-300 px-3 py-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                        value={form.type}
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            type: e.target.value as ProductCategoryType,
                          }))
                        }
                        required
                      >
                        <option value={ProductCategoryType.ESIM}>eSim</option>
                        <option value={ProductCategoryType.PHYSICAL}>
                          Physical
                        </option>
                      </select>
                    </div>

                    {/* Châu lục */}
                    <div>
                      <label className="block mb-2 text-sm font-medium text-gray-700">
                        Châu lục <span className="text-red-500">*</span>
                        <span className="text-xs text-gray-500 ml-2">
                          (Giữ Ctrl/Cmd để chọn nhiều)
                        </span>
                      </label>
                      <select
                        multiple
                        className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base min-h-[120px]"
                        value={form.continent}
                        onChange={(e) => {
                          const selectedOptions = Array.from(
                            e.target.selectedOptions
                          ).map((option) => option.value);
                          setForm((prev) => ({
                            ...prev,
                            continent: selectedOptions as any,
                          }));
                        }}
                        required
                      >
                        {Object.entries(CONTINENTS).map(([key, value]) => (
                          <option key={key} value={key} className="py-1">
                            {value.vi}
                          </option>
                        ))}
                      </select>
                      {form.continent.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-2">
                          {form.continent.map((cont) => (
                            <span
                              key={cont}
                              className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                            >
                              {CONTINENTS[cont]?.vi || cont}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {form.type && form.continent.length > 0 && (
                      <>
                        {/* Quốc gia */}
                        <div className="bg-gray-50 p-3 sm:p-4 rounded-lg border border-gray-200">
                          <label className="block mb-3 text-sm font-medium text-gray-700">
                            Quốc gia VI - EN <span className="text-red-500">*</span>
                          </label>
                          <div className="space-y-2 sm:space-y-3">
                            {form.country.map((c, idx) => (
                              <div
                                key={idx}
                                className="flex flex-col sm:flex-row gap-2 bg-white p-2.5 sm:p-3 rounded-lg border border-gray-200"
                              >
                                <div className="flex-1 space-y-2 sm:space-y-0 sm:flex sm:gap-2">
                                  <input
                                    className="w-full sm:flex-1 border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                    placeholder="Tiếng Việt"
                                    value={c.vi}
                                    onChange={(e) =>
                                      setForm((prev) => {
                                        const newCountry = [...prev.country];
                                        newCountry[idx].vi = e.target.value;
                                        return { ...prev, country: newCountry };
                                      })
                                    }
                                    required
                                  />
                                  <input
                                    className="w-full sm:flex-1 border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                    placeholder="English"
                                    value={c.en}
                                    onChange={(e) =>
                                      setForm((prev) => {
                                        const newCountry = [...prev.country];
                                        newCountry[idx].en = e.target.value;
                                        return { ...prev, country: newCountry };
                                      })
                                    }
                                    required
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setForm((prev) => ({
                                      ...prev,
                                      country: prev.country.filter(
                                        (_, i) => i !== idx
                                      ),
                                    }))
                                  }
                                  className="flex-shrink-0 p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors self-center"
                                  aria-label="Xóa quốc gia"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                country: [...prev.country, { vi: "", en: "" }],
                              }))
                            }
                            className="mt-3 w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                          >
                            <Plus className="w-4 h-4" /> Thêm quốc gia
                          </button>
                        </div>

                        {/* Nhà mạng */}
                        <div className="bg-gray-50 p-3 sm:p-4 rounded-lg border border-gray-200">
                          <label className="block mb-3 text-sm font-medium text-gray-700">
                            Nhà mạng  VI - EN <span className="text-red-500">*</span>
                          </label>
                          <div className="space-y-2 sm:space-y-3">
                            {form.networkName.map((n, idx) => (
                              <div
                                key={idx}
                                className="flex flex-col sm:flex-row gap-2 bg-white p-2.5 sm:p-3 rounded-lg border border-gray-200"
                              >
                                <div className="flex-1 space-y-2 sm:space-y-0 sm:flex sm:gap-2">
                                  <input
                                    className="w-full sm:flex-1 border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                    placeholder="Tiếng Việt"
                                    value={n.vi}
                                    onChange={(e) =>
                                      setForm((prev) => {
                                        const newNetwork = [...prev.networkName];
                                        newNetwork[idx].vi = e.target.value;
                                        return { ...prev, networkName: newNetwork };
                                      })
                                    }
                                    required
                                  />
                                  <input
                                    className="w-full sm:flex-1 border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                    placeholder="English"
                                    value={n.en}
                                    onChange={(e) =>
                                      setForm((prev) => {
                                        const newNetwork = [...prev.networkName];
                                        newNetwork[idx].en = e.target.value;
                                        return { ...prev, networkName: newNetwork };
                                      })
                                    }
                                    required
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setForm((prev) => ({
                                      ...prev,
                                      networkName: prev.networkName.filter(
                                        (_, i) => i !== idx
                                      ),
                                    }))
                                  }
                                  className="flex-shrink-0 p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors self-center"
                                  aria-label="Xóa nhà mạng"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                networkName: [
                                  ...prev.networkName,
                                  { vi: "", en: "" },
                                ],
                              }))
                            }
                            className="mt-3 w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                          >
                            <Plus className="w-4 h-4" /> Thêm nhà mạng
                          </button>
                        </div>
                      </>
                    )}

                    {/* Trạng thái (chỉ hiện khi edit) */}
                    {isEdit && (
                      <div className="bg-gray-50 p-3 sm:p-4 rounded-lg border border-gray-200">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={form.isActive}
                            onChange={(e) =>
                              setForm((prev) => ({
                                ...prev,
                                isActive: e.target.checked,
                              }))
                            }
                            className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
                          />
                          <span className="text-sm font-medium text-gray-700">
                            Trạng thái hoạt động
                          </span>
                        </label>
                      </div>
                    )}
                  </form>
                     {/* Footer - Fixed */}
                <div className="border-t border-gray-200 p-4 sm:p-6 bg-gray-50 ">
                  <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
                    <button
                      type="button"
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium order-2 sm:order-1"
                      onClick={() => {
                        setIsOpen(false);
                        onClose();
                      }}
                    >
                      <X className="w-4 h-4" />
                      Hủy
                    </button>
                    <button
                      type="submit"
                      onClick={handleSubmit}
                      className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md hover:shadow-lg order-1 sm:order-2"
                    >
                      <Check className="w-4 h-4" />
                      {isEdit ? "Cập nhật" : "Tạo mới"}
                    </button>
                  </div>
                </div>
                </div>

             
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}