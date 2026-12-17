// Thông tin liên hệ dùng chung cho cả hai ngôn ngữ.
// Nguồn: ấn phẩm và biển hiệu do khách cung cấp (thư mục public/photos).

export const site = {
  name: "Tân Á",
  legalName: "Công ty Cổ phần Dịch thuật Chuyên nghiệp Tân Á",
  url: process.env.SITE_URL ?? "http://localhost:3000",
  since: 2013,
  hotline: { display: "0399 029 326", tel: "0399029326" },
  hotline2: { display: "0979 135 515", tel: "0979135515" },
  zalo: "https://zalo.me/0399029326",
  facebook: "https://www.facebook.com/dichthuattana",
  translationSite: "https://dichthuattana.com",
  offices: [
    {
      key: "hanoi",
      address: "Tầng 4, 31 Vũ Ngọc Phan, Láng Hạ, Đống Đa, Hà Nội",
    },
    {
      key: "danang",
      address: "Tầng trệt, 298 Phan Châu Trinh, Q. Hải Châu, Đà Nẵng",
    },
    {
      key: "hcm",
      address: "Tầng trệt, Tòa nhà Phúc Khang, 140/1 Lý Chính Thắng, P.7, Q.3, TP.HCM",
    },
  ],
} as const;

export type OfficeKey = (typeof site.offices)[number]["key"];

export const mapLink = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Dịch thuật Tân Á ${address}`)}`;
