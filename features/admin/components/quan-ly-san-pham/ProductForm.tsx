//fix UI 21/11/2025 - Optimized for all devices
"use client";

import { useAdminMedia } from "@/features/admin/hooks/media/useAdminMedia";
import {
  useAdminProductDetail,
  useCreateAdminProduct,
  useUpdateAdminProduct,
} from "@/features/admin/hooks/products/useAdminProducts";
import { MediaUsageEnum } from "@/features/admin/types/media/adminMedia.types";
import {
  CreateProductDto,
  UpdateProductDto,
} from "@/features/admin/types/products/adminProducts.types";
import SunEditorInput from "@/shared/components/SunEditorInput";
import { Loader2, Save, X, XCircle } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

interface ProductFormProps {
  formKey: "create" | "edit";
  productCategoryCode?: string;
  code?: string;
  onClose: () => void;
}

export default function ProductForm({
  formKey,
  productCategoryCode,
  code,
  onClose,
}: ProductFormProps) {
  const isCreate = formKey === "create";
  const { uploadSingle } = useAdminMedia();
  const createMutation = useCreateAdminProduct();
  const updateMutation = useUpdateAdminProduct();

  const { data: productDetail, isLoading } = useAdminProductDetail(
    code || "",
    formKey === "edit"
  );

  // State
  const [nameVi, setNameVi] = useState("");
  const [nameEn, setNameEn] = useState("");
  const [descriptionVi, setDescriptionVi] = useState("");
  const [descriptionEn, setDescriptionEn] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [coverMediaCode, setCoverMediaCode] = useState("");
  const [gallery, setGallery] = useState<{ url: string; mediaCode: string }[]>(
    []
  );
  const [galleryValid, setGalleryValid] = useState(false);
  const [capacities, setCapacities] = useState<string[]>([]);
  // Lưu durations dạng string để xử lý input dễ hơn
  const [durationsInput, setDurationsInput] = useState("");
  const [isActive, setIsActive] = useState(true);

  // Parse durations từ string input sang number array (chỉ lấy số hợp lệ)
  const durations = useMemo(() => {
    if (!durationsInput.trim()) return [];
    return durationsInput
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s !== "" && /^\d+$/.test(s))
      .map((s) => parseInt(s, 10))
      .filter((n) => !isNaN(n) && n > 0);
  }, [durationsInput]);

  // Khi edit, load dữ liệu
  useEffect(() => {
    if (productDetail && formKey === "edit") {
      setNameVi(productDetail.product.name.vi);
      setNameEn(productDetail.product.name.en);
      setDescriptionVi(productDetail.product.description?.vi || "");
      setDescriptionEn(productDetail.product.description?.en || "");
      setCoverUrl(productDetail.product.cover.url);
      setCoverMediaCode(productDetail.product.cover.mediaCode);
      setGallery(
        (productDetail.product.gallery || []).filter(
          (img) => img.url && img.mediaCode
        )
      );
      setGalleryValid(
        (productDetail.product.gallery || []).filter(
          (img) => img.url && img.mediaCode
        ).length > 0
      );
      setCapacities(productDetail.product.capacities);
      // Load durations thành string
      setDurationsInput(productDetail.product.durations.join(","));
      setIsActive(productDetail.product.isActive);
    }
  }, [productDetail, formKey]);

  // Xử lý thay đổi input durations - chỉ cho phép số và dấu phẩy
  const handleDurationsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    // Chỉ cho phép: số (0-9) và dấu phẩy (,)
    // Loại bỏ tất cả ký tự không hợp lệ
    const sanitized = value.replace(/[^0-9,]/g, "");
    // Loại bỏ dấu phẩy liên tiếp
    const cleaned = sanitized.replace(/,+/g, ",");
    setDurationsInput(cleaned);
  };

  // Xử lý khi blur - làm sạch input
  const handleDurationsBlur = () => {
    if (!durationsInput.trim()) {
      setDurationsInput("");
      return;
    }
    // Parse và format lại: loại bỏ giá trị rỗng, NaN, số 0
    const validNumbers = durationsInput
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s !== "" && /^\d+$/.test(s))
      .map((s) => parseInt(s, 10))
      .filter((n) => !isNaN(n) && n > 0);

    setDurationsInput(validNumbers.join(","));
  };

  const handleGalleryChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const overSize = files.some((file) => file.size > 1 * 1024 * 1024);
    if (overSize) {
      toast.error("Mỗi file ảnh trong gallery phải nhỏ hơn 1MB.");
      return;
    }

    try {
      const results = await Promise.all(
        files.map((file) => uploadSingle(file, MediaUsageEnum.PRODUCT))
      );
      const newGallery = results
        .map((res) => res.data)
        .filter((data) => data?.url && data?.mediaCode)
        .map((data) => ({
          url: data.url,
          mediaCode: data.mediaCode,
        }));

      setGallery(newGallery);
      setGalleryValid(newGallery.length > 0);

      toast.success("Upload gallery thành công!");
    } catch (err) {
      toast.error("Lỗi khi upload gallery.");
    }
  };

  const isSubmitDisabled = useMemo(() => {
    return (
      !nameVi.trim() ||
      !nameEn.trim() ||
      !coverUrl ||
      !coverMediaCode ||
      !galleryValid ||
      capacities.length === 0 ||
      durations.length === 0
    );
  }, [
    nameVi,
    nameEn,
    coverUrl,
    coverMediaCode,
    galleryValid,
    capacities,
    durations,
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!coverUrl || !coverMediaCode) {
      toast.error("Vui lòng chọn ảnh đại diện.");
      return;
    }

    if (gallery.length === 0) {
      toast.error("Vui lòng upload ít nhất 1 ảnh gallery.");
      return;
    }

    if (durations.length === 0) {
      toast.error("Vui lòng nhập thời hạn sử dụng hợp lệ (chỉ số dương).");
      return;
    }

    const dtoBase = {
      name: { vi: nameVi, en: nameEn },
      description: { vi: descriptionVi, en: descriptionEn },
      cover: { url: coverUrl, mediaCode: coverMediaCode },
      gallery,
      capacities,
      durations,
    };

    if (isCreate) {
      if (!productCategoryCode) {
        toast.error("Thiếu mã danh mục sản phẩm.");
        return;
      }

      const createDto: CreateProductDto = {
        productCategoryCode,
        ...dtoBase,
      };

      createMutation.mutate(createDto, {
        onSuccess: () => {
          toast.success("Tạo sản phẩm thành công!");
          onClose();
        },
        onError: () => toast.error("Lỗi khi tạo sản phẩm."),
      });
    } else {
      if (!code) {
        toast.error("Thiếu mã sản phẩm để cập nhật.");
        return;
      }

      const updateDto: UpdateProductDto = {
        ...dtoBase,
        isActive,
      };

      updateMutation.mutate(
        { code, dto: updateDto },
        {
          onSuccess: () => {
            toast.success("Cập nhật sản phẩm thành công!");
            onClose();
          },
          onError: () => toast.error("Lỗi khi cập nhật sản phẩm."),
        }
      );
    }
  };

  const handleCoverChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 1 * 1024 * 1024) {
      toast.error("File vượt quá 1MB.");
      return;
    }

    const result = await uploadSingle(file, MediaUsageEnum.PRODUCT);
    if (!result.data) {
      toast.error("Lỗi upload ảnh: Không có dữ liệu trả về.");
      return;
    }
    setCoverUrl(result.data.url);
    setCoverMediaCode(result.data.mediaCode);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 ">
      <div className="bg-white rounded-lg shadow-2xl mx-auto container max-h-[100vh]  flex flex-col">
        {/* Header - Fixed */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 flex-shrink-0">
          <h3 className="text-lg sm:text-xl font-bold text-gray-800">
            {isCreate ? "Tạo sản phẩm" : "Chỉnh sửa sản phẩm"}
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 sm:p-2 rounded-lg hover:bg-red-50 transition-colors flex-shrink-0"
            aria-label="Đóng"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-red-600" />
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="overflow-y-auto flex-1 p-4 sm:p-6">
          {formKey === "edit" && isLoading ? (
            <div className="flex items-center justify-center py-12">
              <div className="flex items-center gap-3 text-gray-600">
                <Loader2 className="animate-spin w-5 h-5" />
                <span className="text-sm sm:text-base">
                  Đang tải dữ liệu...
                </span>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {/* Tên sản phẩm */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Tên sản phẩm (VI) <span className="text-red-500">*</span>
                  </label>
                  <input
                    value={nameVi}
                    onChange={(e) => setNameVi(e.target.value)}
                    className="w-full border border-gray-300 p-2.5 sm:p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="Nhập tên tiếng Việt"
                    required
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm font-medium text-gray-700">
                    Tên sản phẩm (EN) <span className="text-red-500">*</span>
                  </label>
                  <input
                    value={nameEn}
                    onChange={(e) => setNameEn(e.target.value)}
                    className="w-full border border-gray-300 p-2.5 sm:p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                    placeholder="Enter English name"
                    required
                  />
                </div>
              </div>

              {/* Mô tả */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Mô tả (VI)
                </label>
                <div className="border border-gray-300 rounded-lg overflow-hidden">
                  <SunEditorInput
                    value={descriptionVi}
                    onChange={setDescriptionVi}
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Mô tả (EN)
                </label>
                <div className="border border-gray-300 rounded-lg overflow-hidden">
                  <SunEditorInput
                    value={descriptionEn}
                    onChange={setDescriptionEn}
                  />
                </div>
              </div>

              {/* Ảnh đại diện */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Ảnh đại diện <span className="text-red-500">*</span>
                  <span className="text-xs text-gray-500 ml-2">
                    (Tối đa 1MB)
                  </span>
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverChange}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                />
                {coverUrl && (
                  <div className="mt-3">
                    <img
                      src={
                        coverUrl.startsWith("http")
                          ? coverUrl
                          : process.env.NEXT_PUBLIC_IMAGE_URL + coverUrl
                      }
                      alt="cover"
                      className="w-32 h-32 sm:w-40 sm:h-40 object-cover rounded-lg border-2 border-gray-200 shadow-sm"
                    />
                  </div>
                )}
              </div>

              {/* Bộ sưu tập ảnh */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Bộ sưu tập ảnh <span className="text-red-500">*</span>
                  <span className="text-xs text-gray-500 ml-2">
                    (Tối đa 1MB/ảnh)
                  </span>
                </label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleGalleryChange}
                  className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                />
                {gallery.length > 0 && (
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-2 sm:gap-3 mt-3">
                    {gallery
                      .filter((img) => img && img.url)
                      .map((img, idx) => (
                        <div key={idx} className="relative group">
                          <img
                            src={
                              img.url.startsWith("http")
                                ? img.url
                                : process.env.NEXT_PUBLIC_IMAGE_URL + img.url
                            }
                            alt={`gallery-${idx}`}
                            className="w-full aspect-square object-cover rounded-lg border-2 border-gray-200 shadow-sm"
                          />
                        </div>
                      ))}
                  </div>
                )}
              </div>

              {/* Dung lượng */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Dung lượng <span className="text-red-500">*</span>
                  <span className="text-xs text-gray-500 ml-2">
                    (VD: 1GB,5GB,10GB)
                  </span>
                </label>
                <input
                  value={capacities.join(",")}
                  onChange={(e) =>
                    setCapacities(
                      e.target.value.split(",").map((s) => s.trim())
                    )
                  }
                  className="w-full border border-gray-300 p-2.5 sm:p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="1GB,5GB,10GB"
                  required
                />
              </div>

              {/* Thời hạn sử dụng - CHỈ CHO PHÉP SỐ VÀ DẤU PHẨY */}
              <div>
                <label className="block mb-2 text-sm font-medium text-gray-700">
                  Thời hạn sử dụng <span className="text-red-500">*</span>
                  <span className="text-xs text-gray-500 ml-2">
                    (Số ngày, VD: 30,60,90)
                  </span>
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  value={durationsInput}
                  onChange={handleDurationsChange}
                  onBlur={handleDurationsBlur}
                  className="w-full border border-gray-300 p-2.5 sm:p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm sm:text-base"
                  placeholder="30,60,90"
                  required
                />
                {/* Hiển thị preview các giá trị hợp lệ */}
                {durations.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1">
                    {durations.map((d, i) => (
                      <span
                        key={i}
                        className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-medium"
                      >
                        {d} ngày
                      </span>
                    ))}
                  </div>
                )}
                {durationsInput && durations.length === 0 && (
                  <p className="mt-1 text-xs text-red-500">
                    Vui lòng nhập số ngày hợp lệ (số dương, cách nhau bởi dấu
                    phẩy)
                  </p>
                )}
              </div>

              {/* Trạng thái (chỉ hiện khi edit) */}
              {!isCreate && (
                <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                    <span className="text-sm font-medium text-gray-700">
                      Trạng thái hoạt động:
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsActive(!isActive)}
                      className={`flex items-center justify-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? "bg-green-100 text-green-700 hover:bg-green-200"
                          : "bg-red-100 text-red-700 hover:bg-red-200"
                      }`}
                    >
                      {isActive ? "✓ Đang hoạt động" : "✕ Ngưng hoạt động"}
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}
          {/* Footer - Fixed */}
          <div className="border-t bg-white p-4 sm:p-5 rounded-b-lg mt-4">
            <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium order-2 sm:order-1"
              >
                <XCircle className="w-4 h-4" />
                Hủy
              </button>
              <button
                type="submit"
                onClick={handleSubmit}
                className={`w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg font-medium transition-all duration-200 order-1 sm:order-2 ${
                  isSubmitDisabled
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg"
                }`}
                disabled={isSubmitDisabled}
              >
                <Save className="w-4 h-4" />
                {isCreate ? "Tạo mới" : "Cập nhật"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
