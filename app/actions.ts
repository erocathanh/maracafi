"use server"; // <--- Câu thần chú bắt buộc: Chạy trên Server, bảo mật tuyệt đối.

export async function submitPilot(formData: any) {
  // 1. In dữ liệu ra Terminal của Server để kiểm tra
  console.log("------------------------------------------------");
  console.log("🚀 CÓ KHÁCH HÀNG MỚI ĐĂNG KÝ PILOT:");
  console.log("------------------------------------------------");
  console.log("🏠 Tên tiệm:", formData.salonName);
  console.log("👤 Chủ tiệm:", formData.ownerName);
  console.log("📞 SĐT:", formData.phone);
  console.log("📍 Postcode:", formData.postcode);
  console.log("------------------------------------------------");

  // 2. Giả lập độ trễ mạng (giống như đang lưu vào Database thật)
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // 3. Trả về kết quả thành công cho Client
  return { 
    success: true, 
    message: "Dữ liệu đã được Server ghi nhận!" 
  };
}