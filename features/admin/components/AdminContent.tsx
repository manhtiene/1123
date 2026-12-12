"use client";

import { useAdminPage } from "../contexts/AdminPageContext";
import OrdersList from "./quan-ly-don-hang/OrderList";
import DiscountList from "./quan-ly-don-hang/quan-ly-ma-giam-gia/DiscountList";
import ProductsList from "./quan-ly-san-pham/ProductList";
import ProductCategoryList from "./quan-ly-san-pham/quan-ly-danh-muc/ProductCategoryList";

// Ghi chú: AdminContent là component chính để điều khiển giao diện quản trị dựa trên trạng thái currentPage từ AdminPageContext
const AdminContent = () => {
  // Lấy currentPage và setCurrentPage từ context để quản lý trạng thái trang
  const { currentPage } = useAdminPage();

  // Ghi chú: Hàm renderPage sử dụng switch case để hiển thị component tương ứng với currentPage
  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <OrdersList />;
      case "products-list":
        return <ProductsList />;
      case "products-categories":
        return <ProductCategoryList />;
      case "orders-all":
        return <OrdersList />;
      case "MaGiamGia":
        return <DiscountList />;
      default:
        // Ghi chú: Hiển thị trang mặc định nếu currentPage không khớp
        return <DefaultPage pageName={currentPage} />;
    }
  };

  return (
    <div className="flex-1 bg-gray-100 h-[calc(100vh-4rem)] overflow-hidden">
      <div className="h-full w-full overflow-auto">
        <div className="min-w-full inline-block">
          <div className="overflow-x-auto overflow-y-auto scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200">
            {renderPage()}
          </div>
        </div>
      </div>
    </div>
  );
};

// Ghi chú: DefaultPage hiển thị thông báo khi tính năng chưa được kích hoạt
const DefaultPage = ({ pageName }: { pageName: string }) => {
  return (
    <div className="p-6 sm:p-8 lg:p-10 max-w-5xl mx-auto">
      Trang {pageName} chưa được hỗ trợ.
    </div>
  );
};

export default AdminContent;
