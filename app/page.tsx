import React from "react";
import PlaceCard, { Place } from "../components/PlaceCard";


const places: Place[] = [
  {
    id: 1,
    name: "Honda NT1100",
    description:
      "ยินดีต้อนรับสู่ยุคใหม่ของการท่องเที่ยวกับ NT1100 มอเตอร์ไซค์ขนาด 1 ลิตรในฝันของใครหลายๆ คนที่จะทำให้บางสิ่งที่อยู่ภายในตัวคุณต่างไปจากเดิม ด้วยเครื่องยนต์ 2 ลูกสูบ อันทรงพลังที่ฝังตัวอยู่ในแชสซี ผสมผสานความคล่องตัวสำหรับการขับขี่ในเมือง โดเด่นด้วยการควบคุมที่ยอดเยี่ยมและการออกแบบสไตล์ GT พร้อมความสะดวกสบายและเทคโนโลยีที่เหนือชั้น",
    imageUrl:
      "https://bims43.motorshow.in.th/wp-content/uploads/2022/04/Honda-NT1100-1536x1152.jpg",
    placeId: "item1",
    },
  {
    id: 2,
    name: "Kawasaki Versys 1000",
    description:
      " ไม่ว่าจะเดินทางไปบนถนนสายใด ไม่ว่าจะไปเดี่ยวหรือไปเป็นคู่ ไม่ว่าจะระยะใกล้หรือไกลสุดขอบโลก Versys 1000 รุ่นใหม่ล่าสุดจะมอบประสบการณ์การขับขี่ที่สนุกเร้าใจด้วยเครื่องยนต์ 4 สูบ และโครงสร้างรถที่คล่องตัว ตอบสนองไวต่อการควบคุม อีกทั้งเบาะนั่งที่ปรับให้อยู่ในท่านั่งตรง ทำให้ขับขี่สบาย เหมาะสำหรับการขับขี่ในเมืองหรือลัดเลาะไปตามถนนที่ลดเลี้ยวในการขี่ทางไกล",
    imageUrl:
      "https://bims43.motorshow.in.th/wp-content/uploads/2022/04/Kawasaki-Versys-1000-1024x768.jpg",
    placeId: "item2",
  },
  {
    id: 3,
    name: "Ducati Multistrada V4",
    description:
      " สปอร์ตยิ่งขึ้น ทัวร์ริ่งมากขึ้น แข็งแกร่งยิ่งขึ้นในการใช้งานทางวิบากและเป็นมิตรเมื่อขับขี่ในเมือง ด้วยเครื่องยนต์ V4 Granturismo ใหม่ ทำให้การขับขี่บนทุกเส้นทางเต็มไปด้วยเรื่องน่าตื่นเต้น พร้อมเดินทางไกลด้วยระบบนำทางที่สามารถดูได้บนแดชบอร์ดและระบบเรดาร์ช่วยเหลือผู้ขี่ที่เป็นนวัตกรรมใหม่ซึ่งจะช่วยให้คุณมีประสบการณ์การขับขี่ที่ยอดเยี่ยม",
    imageUrl:
      "https://bims43.motorshow.in.th/wp-content/uploads/2022/04/Ducati-Multistrada-V4-700x525.jpg",
    placeId: "item3",},
  {
    id: 4,
    name: "Harley-Davidson Pan America",
    description:
      "Pan America 1250 รถมอเตอร์ไซค์อเนกประสงค์สองล้อรุ่นบุกเบิกที่สร้างขึ้นเพื่อความทนทาน ดีไซน์มาเพื่อการสำรวจ และออกแบบทางวิศวกรรมมาเพื่อการผจญภัย เป็นการรังสรรค์ขึ้นตามวิสัยทัศน์ที่เน้นประโยชน์ใช้สอย ฝังรากลึกอยู่ในจิตวิญญาณของมอเตอร์ไซค์ออฟโรดสัญชาติอเมริกันคันนี้",
    imageUrl:
      "https://bims43.motorshow.in.th/wp-content/uploads/2022/04/HD-Pan-America-1536x1152.jpg",
  
    placeId: "item4",},
  {
    id: 5,
    name: "Suzuki V-Strom 1050",
    description:
      " V-Strom 1050 มีการออกแบบไฟหน้าใหม่ด้วยรูปทรงสี่เหลี่ยมอันเป็นเอกลักษณ์ ไฟหน้าส่องสว่างพื้นผิวถนนและไหล่ทางได้อย่างชัดเจนเพื่อทัศนวิสัยที่ดีเยี่ยม รุ่นนี้มาพร้อมกับแฮนด์จับเทเปอร์อะลูมิเนียมน้ำหนักเบาในขณะที่ยังคงความแข็งแรงเอาไว้ ส่วนตัวรถมีรูปลักษณ์การออกแบบที่ปรับปรุงจากรถตระกูล DR-Z ซึ่งเป็นมอเตอร์ไซค์สำหรับนักแข่งแนววิบาก",
    imageUrl:
      "https://bims43.motorshow.in.th/wp-content/uploads/2022/04/Suzuki-V-Strom-1050-1536x1152.jpg",
      placeId: "item5",
  },
];


export default function HomePage() {
  return (
    <main
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "24px",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "24px" }}>
        5 มอเตอร์ไซค์ทัวร์ริ่ง 1,000 ซีซี สุดสายท่องเที่ยวผจญภัย
      </h1>

      {places.map((place) => (
        <PlaceCard key={place.id} place={place} />
      ))}

      <div className="carousel w-full mt-8">
        {places.map((place, index) => {
          const prevIndex = (index - 1 + places.length) % places.length;
          const nextIndex = (index + 1) % places.length;

          return (
            <div
              key={place.id}
              id={`slide${index + 1}`}
              className="carousel-item relative w-full"
            >
              <img src={place.imageUrl} className="w-full max-h-[400px] object-contain" />
              <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
                <a href={`#slide${prevIndex + 1}`} className="btn btn-circle">
                  ❮
                </a>
                <a href={`#slide${nextIndex + 1}`} className="btn btn-circle">
                  ❯
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
