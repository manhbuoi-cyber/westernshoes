import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css"; 
import SimpleSlider from "@/app/components/slider/slider";

const productsData = {
  "1": { name: "Giày Tây Da Bò Cao Cấp", price: "1.200.000₫", img: "/tay1.jpg", desc: "Mô tả giày 1: Da bò thật nguyên tấm." },
  "2": { name: "Giày Tây Công Sở Đen", price: "980.000₫", img: "/tay2.jpg", desc: "Mô tả giày 2: Kiểu dáng Oxford thanh lịch." },
  "3": { name: "Giày Tây Nâu Sang Trọng", price: "1.350.000₫", img: "/tay3.jpg", desc: "Mô tả giày 3: Màu nâu patina thủ công." },
  "4": { name: "Giày Tây Derby", price: "1.370.000₫", img: "/tay4.jpg", desc: "Mô tả giày 4: Đế cao su chống trượt." },
  "5": { name: "Giày Tây Loafer", price: "1.779.000₫", img: "/tay5.jpg", desc: "Mô tả giày 5: Giày lười tiện lợi, sang trọng." },
  "6": { name: "Giày Tây Monk Strap", price: "3.000.000₫", img: "/tay7.jpg", desc: "Mô tả giày 6: Khóa cài kép độc đáo." },
};

export default async function Chitietsanpham({ params }) {
  const { id } = await params; // Lấy ID từ URL
  const product = productsData[id] || productsData["1"]; 

  return (
    <div className={styles.wrapper}>
      {/* Header đơn giản để quay lại */}
      <header className={styles.header} style={{background: '#c00', padding: '10px', textAlign: 'center'}}>
         <Link href="/" style={{color: 'white', fontWeight: 'bold', textDecoration: 'none'}}>← QUAY LẠI TRANG CHỦ</Link>
      </header>

      <main className={styles.container}>
        <div style={{display: 'flex', gap: '40px', padding: '40px'}}>
          <Image src={product.img} alt={product.name} width={400} height={400} />
          <div>
            <h1>{product.name}</h1>
            <h2 style={{color: 'red'}}>{product.price}</h2>
            <p>{product.desc}</p>
            <button style={{padding: '10px 20px', background: 'black', color: 'white'}}>MUA NGAY</button>
          </div>
        </div>
      </main>
    </div>
  );
}