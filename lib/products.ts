export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  oldPrice?: number;
  tag?: string; // Flash | Bán chạy | Luxury | Healthy | Giá tốt | Doanh nghiệp...
  description: string;
  highlights: string[];
  image?: string; // ví dụ: "/images/products/p1.jpg"
};

export const TAGS = [
  "Flash",
  "Bán chạy",
  "Luxury",
  "Healthy",
  "Giá tốt",
  "Doanh nghiệp",
] as const;

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    slug: "hop-qua-tet-premium-01",
    name: "Hộp quà Tết Premium 01 — Set sang trọng",
    price: 699000,
    oldPrice: 899000,
    tag: "Bán chạy",
    image: "/images/products/flash05.jpg",
    description:
      "Set quà phù hợp biếu tặng gia đình/đối tác. Đóng gói sang trọng, kèm thiệp chúc Tết.",
    highlights: ["Đóng gói cao cấp", "Giao nhanh nội thành", "Hỗ trợ xuất hoá đơn"],
    // image: "/images/products/p1.jpg",
  },
  {
    id: "p2",
    slug: "gio-qua-tet-luxury-02",
    name: "Giỏ quà Tết Luxury 02 — Vang & bánh",
    price: 899000,
    oldPrice: 1199000,
    tag: "Luxury",
    image: "/images/products/flash06.jpg",
    description: "Giỏ quà cao cấp tặng doanh nghiệp, phối quà đẹp và chắc chắn.",
    highlights: ["Phối quà theo ngân sách", "Miễn phí thiệp", "Đổi trả 7 ngày"],
  },
  {
    id: "p3",
    slug: "combo-healthy-03",
    name: "Combo Healthy 03 — Hạt dinh dưỡng",
    price: 499000,
    oldPrice: 650000,
    tag: "Healthy",
    image: "/images/products/flash07.jpg",
    description: "Combo hạt dinh dưỡng & bánh kẹo — phù hợp tặng bạn bè, đồng nghiệp.",
    highlights: ["Lành mạnh", "Giá tốt", "Gói quà miễn phí"],
  },
  {
    id: "p4",
    slug: "hop-qua-doanh-nghiep-04",
    name: "Hộp quà Doanh nghiệp 04 — Số lượng lớn",
    price: 1299000,
    oldPrice: 1599000,
    tag: "Doanh nghiệp",
    image: "/images/products/flash08.jpg",
    description: "Dành cho đơn hàng số lượng lớn, hỗ trợ in logo/thiệp theo yêu cầu.",
    highlights: ["In logo theo yêu cầu", "Chiết khấu số lượng", "Hợp đồng rõ ràng"],
  },
  {
    id: "p5",
    slug: "flash-set-05",
    name: "Flash Set 05 — Trà & bánh",
    price: 589000,
    oldPrice: 799000,
    tag: "Flash",
    image: "/images/products/flash01.jpg",
    description: "Set gọn gàng, đẹp, dễ biếu tặng, phù hợp mọi đối tượng.",
    highlights: ["Đẹp – gọn – sang", "Giao nhanh", "Giữ giá tốt"],
  },
  {
    id: "p6",
    slug: "gio-qua-gia-tot-06",
    name: "Giỏ quà Giá tốt 06 — Combo bánh kẹo",
    price: 459000,
    oldPrice: 599000,
    tag: "Flash",
    image: "/images/products/flash02.jpg",
    description: "Giỏ quà tiết kiệm nhưng vẫn sang, nhiều lựa chọn.",
    highlights: ["Tiết kiệm", "Đủ món", "Gói đẹp"],
  },
  {
    id: "p7",
    slug: "hop-qua-luxury-07",
    name: "Hộp quà Luxury 07 — Vang nhập",
    price: 1599000,
    oldPrice: 1899000,
    tag: "Luxury",
    image: "/images/products/flash03.jpg",
    description: "Set cao cấp, phù hợp biếu sếp/đối tác quan trọng.",
    highlights: ["Vang nhập", "Bao bì cao cấp", "Thiệp sang"],
  },
  {
    id: "p8",
    slug: "combo-healthy-08",
    name: "Combo Healthy 08 — Hạt & trái cây sấy",
    price: 399000,
    oldPrice: 520000,
    tag: "Healthy",
    image: "/images/products/flash04.jpg",
    description: "Combo lành mạnh, hợp xu hướng, đóng gói đẹp.",
    highlights: ["Lành mạnh", "Hợp xu hướng", "Quà tặng tinh tế"],
  },
];

export function findProductBySlug(slug: string) {
  return PRODUCTS.find((p) => p.slug === slug);
}