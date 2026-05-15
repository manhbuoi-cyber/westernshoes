import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  const products = [
    { id: 1, name: "Giày Tây Da Bò Cao Cấp", price: "1.200.000₫", oldPrice: "1.500.000₫", percent: "-20%", stock: 15, img: "/tay1.jpg" },
    { id: 2, name: "Giày Tây Công Sở Đen", price: "980.000₫", oldPrice: "1.200.000₫", percent: "-18%", stock: 20, img: "/tay2.jpg" },
    { id: 3, name: "Giày Tây Nâu Sang Trọng", price: "1.350.000₫", oldPrice: "1.600.000₫", percent: "-15%", stock: 10, img: "/tay3.jpg" },
    { id: 4, name: "Giày Tây Derby", price: "1.370.000₫", oldPrice: "1.750.000₫", percent: "-15%", stock: 20, img: "/tay4.jpg" },
    { id: 5, name: "Giày Tây Loafer", price: "1.779.000₫", oldPrice: "2.100.000₫", percent: "-15%", stock: 15, img: "/tay5.jpg" },
    { id: 6, name: "Giày Tây Monk Strap", price: "3.000.000₫", oldPrice: "3.750.000₫", percent: "-15%", stock: 10, img: "/tay7.jpg" },
  ];

  return (
    <div className={styles.container}>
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

      {/* BANNER POSTER */}
      <section className={styles.heroPoster}>
        <div className={styles.posterWrapper}>
          <Image 
            src="/banner2.png" 
            alt="Pierre Cardin Classic Collection"
            fill 
            style={{ objectFit: 'cover' }} 
            priority
          />
          <div className={styles.posterContent}>
            <h1 className={styles.mainTitle}></h1>
          </div>
        </div>
      </section>

      {/* DANH SÁCH SẢN PHẨM */}
      <div className={styles.item2}>
        <div className={styles.mainContent}>
          {products.map((product) => (
            <div key={product.id} className={styles.product}>
              <Link href={`/chitietsanpham?id=${product.id}`} className={styles.productLink}>
                <div className={styles.mainProduct}>
                  <div className={styles.productImage}>
                    <Image src={product.img} alt={product.name} width={150} height={150} />
                  </div>
                  <div className={styles.productName}>
                    <h5>{product.name}</h5>
                  </div>
                  <div className={styles.productPrice}>
                    <strong className={styles.price}>{product.price}</strong>
                    <span>
                      <label className={styles.oldPrice}>{product.oldPrice}</label>
                      <small className={styles.percent}> {product.percent}</small>
                    </span>
                  </div>
                  <div className={styles.productRemain}>
                    <span>Còn {product.stock} đôi</span>
                  </div>
                </div>
              </Link>
              <div className={styles.buyButton}>
                <Link href={`/chitietsanpham?id=${product.id}`}>Mua ngay</Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER - CHỈ GIỮ LẠI MỘT FOOTER DUY NHẤT */}
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          {/* Cột 1: Thương hiệu */}
          <div className={styles.footerColumn}>
            <div className={styles.footerBrand}>PIERRE CARDIN</div>
            <h4 className={styles.companyName}>CÔNG TY CỔ PHẦN THƯƠNG MẠI VÀ DỊCH VỤ EMALL</h4>
            <div className={styles.footerContent}>
              <p><span>Địa chỉ:</span> 441B Hai Bà Trưng, P. Võ Thị Sáu, Q.3, TP. HCM</p>
              <p><span>Hotline:</span> (028) 3622 6617</p>
              <p><span>Email:</span> info@emallvietnam.vn</p>
            </div>
          </div>

          {/* Cột 2: Chính sách */}
          <div className={styles.footerColumn}>
            <h4 className={styles.footerTitle}>CHÍNH SÁCH</h4>
            <ul className={styles.footerLinks}>
              <li><Link href="/">Chính sách bảo mật</Link></li>
              <li><Link href="/">Chính sách đổi trả</Link></li>
              <li><Link href="/">Chính sách bảo hành</Link></li>
            </ul>
          </div>

          {/* Cột 3: Kết nối */}
          <div className={styles.footerColumn}>
            <h4 className={styles.footerTitle}>KẾT NỐI</h4>
            <div className={styles.socialGroup}>
              <button className={styles.socialBtn}>Facebook</button>
              <button className={styles.socialBtn}>Zalo</button>
            </div>
          </div>
        </div>

        <div className={styles.copyright}>
          <p>Copyright © 2026 <strong>PIERRE CARDIN</strong>. All rights reserved.</p>
        </div>
      </footer>
    </div> // ĐÂY LÀ THẺ ĐÓNG CHO styles.container BAN ĐẦU
  );
}