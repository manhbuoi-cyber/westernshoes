"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

export default function Chitietsanpham() {
  const thumbnails = ["/tay1.jpg", "/tay2.jpg", "/tay3.jpg", "/tay4.jpg", "/tay5.jpg"];
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === thumbnails.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? thumbnails.length - 1 : prev - 1));
  };

  return (
    <div className={styles.wrapper}>
      {/* HEADER */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.brandName}>PIERRE CARDIN</div>
          <nav className={styles.navLinks}>
            <Link href="/">TRANG CHỦ</Link>
            <Link href="/">GIÀY NAM</Link>
            <Link href="/">HÀNG MỚI</Link>
            <Link href="/">LIÊN HỆ</Link>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <div className={styles.container}>
          <div className={styles.gallery}>
            {/* Danh sách ảnh nhỏ */}
            <div className={styles.thumbnailList}>
              {thumbnails.map((img, index) => (
                <div
                  key={index}
                  className={`${styles.thumbnailItem} ${index === currentIndex ? styles.activeThumb : ""}`}
                  onClick={() => setCurrentIndex(index)}
                >
                  <Image src={img} alt="thumb" width={70} height={70} />
                </div>
              ))}
            </div>

            {/* Ảnh chính */}
            <div className={styles.mainImageWrapper}>
              <div className={styles.badgeDiscount}>-27%</div>
              <button className={`${styles.navBtn} ${styles.prevBtn}`} onClick={prevSlide}>&#10094;</button>
              <Image
                src={thumbnails[currentIndex]}
                alt="Giày chính"
                width={500}
                height={500}
                className={styles.primaryImg}
                priority
              />
              <button className={`${styles.navBtn} ${styles.nextBtn}`} onClick={nextSlide}>&#10095;</button>

              <div className={styles.dotsPagination}>
                {thumbnails.map((_, idx) => (
                  <span
                    key={idx}
                    className={`${styles.dot} ${idx === currentIndex ? styles.activeDot : ""}`}
                    onClick={() => setCurrentIndex(idx)}
                  ></span>
                ))}
              </div>
            </div>
          </div>

          {/* THÔNG TIN INFO */}
          <div className={styles.info}>
            <nav className={styles.breadcrumb}>Trang chủ / Giày Nam / Penny Loafer</nav>
            <h1 className={styles.productTitle}>
              [ĐẾ DA] Giày Penny Loafer Pierre Cardin - PCMFWLG 359
            </h1>

            <div className={styles.priceSection}>
              <span className={styles.currentPrice}>1,996,000₫</span>
              <span className={styles.oldPrice}>4,990,000₫</span>
            </div>

            <div className={styles.divider} />

            <div className={styles.shippingBox}>
              <p>🚚 <strong>Miễn phí vận chuyển</strong> cho đơn hàng từ 500.000đ</p>
              <p>🛡️ <strong>Bảo hành</strong> 6 tháng lỗi kỹ thuật</p>
            </div>

            <div className={styles.sizeSelection}>
              <div className={styles.labelRow}>
                <span className={styles.label}>CHỌN KÍCH CỠ:</span>
                <span className={styles.sizeGuideLink}>Hướng dẫn chọn size</span>
              </div>
              <div className={styles.sizeList}>
                {[39, 40, 41, 42, 43].map((size) => (
                  <button key={size} className={styles.sizeBtn}>{size}</button>
                ))}
              </div>
            </div>

            <div className={styles.actionButtons}>
              <button className={styles.btnAddCart}>THÊM VÀO GIỎ HÀNG</button>
              <button className={styles.btnBuyNow}>MUA NGAY</button>
            </div>
          </div>
        </div>

        {/* PHẦN CHI TIẾT SẢN PHẨM */}
        <div className={styles.detailDescriptionSection}>
          <div className={styles.containerDetail}>
            <div className={styles.detailHeader}>
              <h3 className={styles.sectionTitle}>THÔNG TIN CHI TIẾT</h3>
              <p className={styles.productSubName}>[ĐẾ DA] Giày Penny Loafer Pierre Cardin - PCMFWLG 359</p>
            </div>

            <div className={styles.detailGrid}>
              <div className={styles.detailColumn}>
                <h4 className={styles.columnTitle}>1. Câu chuyện sản phẩm</h4>
                <p className={styles.textContent}>
                  <strong>Giày Horsebit Loafer Pierre Cardin - Phong Cách Hoàng Gia</strong>
                </p>
                <p className={styles.textContent}>
                  Thiết kế hiện đại với họa tiết khóa móng ngựa thời thượng. Đế Giày chế tác thủ công theo công nghệ McKay/ Goodyear lâu đời nhất châu Âu.
                </p>
              </div>

              <div className={styles.detailColumn}>
                <h4 className={styles.columnTitle}>2. Chất liệu & Đặc tính</h4>
                <ul className={styles.specList}>
                  <li><span>Chất liệu:</span> 100% Da bò nhập khẩu cao cấp</li>
                  <li><span>Công nghệ:</span> May đế thủ công McKay/Goodyear</li>
                  <li><span>Đế ngoài:</span> Đế da kết hợp cao su chống trượt</li>
                </ul>
              </div>
            </div>

            <div className={styles.sizeGuideSection}>
              <h4 className={styles.columnTitle}>3. Hướng dẫn chọn Size</h4>
              <div className={styles.sizeImageWrapper}>
                <Image
                  src="https://file.hstatic.net/200000068876/file/bang_size_final-01__1__f2238ecb5c7f4aac9ae3666ed86c5d1f_grande.png"
                  alt="Bảng size"
                  width={800}
                  height={400}
                  className={styles.sizeImg}
                />
              </div>
            </div>

            <div className={styles.careInstruction}>
              <h4 className={styles.columnTitle}>4. Bảo quản đúng cách</h4>
              <div className={styles.careGrid}>
                <div className={styles.careItem}>🚫 Tránh tiếp xúc nước và nhiệt độ cao</div>
                <div className={styles.careItem}>✨ Sử dụng xi/lotion dưỡng da định kỳ</div>
                <div className={styles.careItem}>🌬️ Bảo quản nơi khô ráo, thoáng mát</div>
                <div className={styles.careItem}>👞 Dùng Shoe-tree để giữ form dáng</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <div className={styles.footerMain}>
            <div className={styles.footerCol}>
              <div className={styles.footerBrand}>PIERRE CARDIN</div>
              <p className={styles.companyName}>CÔNG TY CỔ PHẦN THƯƠNG MẠI VÀ DỊCH VỤ EMALL</p>
              <div className={styles.contactDetails}>
                <p><span>Địa chỉ:</span> 441B Hai Bà Trưng, P. Võ Thị Sáu, Q.3, TP. HCM</p>
                <p><span>Hotline:</span> (028) 3622 6617</p>
                <p><span>Email:</span> info@emallvietnam.vn</p>
              </div>
            </div>

            <div className={styles.footerCol}>
              <h4 className={styles.footerHeading}>CHÍNH SÁCH</h4>
              <ul className={styles.footerLinks}>
                <li><Link href="/">Chính sách bảo mật</Link></li>
                <li><Link href="/">Chính sách đổi trả</Link></li>
                <li><Link href="/">Chính sách bảo hành</Link></li>
              </ul>
            </div>

            <div className={styles.footerCol}>
              <h4 className={styles.footerHeading}>KẾT NỐI</h4>
              <div className={styles.socialGroup}>
                <span className={styles.socialLink}>Facebook</span>
                <span className={styles.socialLink}>Zalo</span>
              </div>
            </div>
          </div>
          <div className={styles.footerBottom}>
            <p>Copyright © 2026 <strong>PIERRE CARDIN</strong>. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}