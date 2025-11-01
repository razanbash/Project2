import React, { useState, useEffect } from "react";

function Partnerships() {
  const [purchase, setPurchase] = useState(null);  

  useEffect(() => {
    if (purchase !== null) {
      console.log(`${purchase}`);
    }
  }, [purchase]);

  const dolls = [
    { id: 1, name: "kati", price: 60, img: "https://i.pinimg.com/736x/41/14/dc/4114dca246d1d3d0193c4fa9d35842c3.jpg" },
    { id: 2, name: "Lily", price: 50, img: "https://i.pinimg.com/736x/b0/d8/ff/b0d8ff56617898cb16191163a98007b5.jpg" },
    { id: 3, name: "Elena", price: 55, img: "https://i.pinimg.com/736x/78/ca/8e/78ca8eb71f6beea9a0c807c889aaddf3.jpg" },
    { id: 4, name: "Olivia", price: 65, img: "https://i.pinimg.com/736x/3d/6e/cb/3d6ecb3021356172a7abec810c11f5d3.jpg" },
    { id: 5, name: "Ava", price: 70, img: "https://i.pinimg.com/736x/be/64/3e/be643e14918e1c1a9c2eb3f2a6a458f6.jpg" },
    { id: 6, name: "Bonnie", price: 60, img: "https://i.pinimg.com/736x/65/66/8e/65668e52d64ad243495ae1053d1018d0.jpg" },
    { id: 7, name: "Isabella", price: 75, img: "https://i.pinimg.com/736x/5e/bf/5a/5ebf5ad9c040ec3fafe0827827ba1693.jpg" },
    { id: 8, name: "Charlotte", price: 80, img: "https://i.pinimg.com/736x/dd/12/b5/dd12b53254b507ecc2f1de7f118a15b1.jpg" },
    { id: 9, name: "Amelia", price: 55, img: "https://i.pinimg.com/736x/bb/63/2f/bb632fcc29b453e7449f7aca96c7350d.jpg" },
    { id: 10, name: "Harper", price: 50, img: "https://i.pinimg.com/736x/e4/81/d4/e481d49a60e7d0bc4b5c4eaa756feeb2.jpg" },
    { id: 11, name: "Evelyn", price: 65, img: "https://i.pinimg.com/736x/a5/2f/aa/a52faa96c4d58fffa161c25b2b4cd473.jpg" },
    { id: 12, name: "Abigail", price: 60, img: "https://i.pinimg.com/736x/ef/4a/c0/ef4ac09686d5663ab858bcccacc3e9bc.jpg" },
    { id: 13, name: "Emily", price: 70, img: "https://i.pinimg.com/736x/1d/a0/cd/1da0cddbf142d059afa6687b7baaa0b3.jpg" },
    { id: 14, name: "Ella", price: 55, img: "https://i.pinimg.com/736x/20/6d/e4/206de46c1ced85ed5037d8f6e000469b.jpg" },
    { id: 15, name: "Scarlett", price: 75, img: "https://i.pinimg.com/736x/1c/c5/a7/1cc5a7d7f5039b7995f03518456ae013.jpg" },
    { id: 16, name: "Aria", price: 65, img: "https://i.pinimg.com/736x/a7/a9/d5/a7a9d5f159aa33d860eef3be516f242c.jpg" },
    { id: 17, name: "Chloe", price: 60, img: "https://i.pinimg.com/736x/d4/64/5d/d4645dcc2863a942c0de6311581add72.jpg" },
    { id: 18, name: "Grace", price: 70, img: "https://i.pinimg.com/736x/b6/af/93/b6af93a179cd889e5c0a2ab377ca982d.jpg" },
    { id: 19, name: "Hannah", price: 55, img: "https://i.pinimg.com/736x/bb/95/60/bb956007b25a63944a49b1d382863524.jpg" },
    { id: 20, name: "Zoe", price: 60, img: "https://i.pinimg.com/736x/bd/3f/f6/bd3ff6bf1dbb79a95d81bfa8cf98f677.jpg" },
    { id: 21, name: "Nora", price: 65, img: "https://i.pinimg.com/736x/aa/74/84/aa7484ba9b03f0881e24b2b7c74175be.jpg" },
    { id: 22, name: "Riley", price: 50, img: "https://i.pinimg.com/736x/62/07/b8/6207b832bf847e1e448e171db19ecf35.jpg" },
    { id: 23, name: "Lillian", price: 75, img: "https://i.pinimg.com/736x/ab/3c/51/ab3c51b5f6a81d4cb9fe377eca35e021.jpg" },
    { id: 24, name: "Aurora", price: 80, img: "https://i.pinimg.com/736x/7a/a9/b0/7aa9b0734f9bc999c05afff028818506.jpg" },
    { id : 25, name: "Violet", price: 55, img: "https://i.pinimg.com/736x/01/32/b3/0132b304fdc9387d4a7fc12ef425e431.jpg" }
    
  ];

  return (
    <div>
    
      <section style={{ backgroundColor: "#ffeaea", padding: "60px 20px", textAlign: "center" }}>
        <h1 style={{ fontSize: "2.5rem", marginBottom: "20px" }}>  Exclusive Dolls Collection
</h1>
        <p style={{ fontSize: "1.2rem", maxWidth: "700px", margin: "0 auto" }}>
          Discover and purchase our unique dolls, crafted with love and care for collectors who value rare and beautiful designs. Find your favorite and add it to your collection today!
        </p>
      </section>

      
      <section style={{ display: "flex", justifyContent: "center", gap: "20px", padding: "40px 20px", flexWrap: "wrap" }}>
        {dolls.map(doll => (
          <div
            key={doll.id}
            style={{
              backgroundColor: "#fff",
              padding: "20px",
              borderRadius: "12px",
              textAlign: "center",
              boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
              width: "220px",
              transition: "transform 0.3s, box-shadow 0.3s",
              position: "relative"
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow = "0 15px 25px rgba(0,0,0,0.2)";
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.1)";
            }}
          >
            <img src={doll.img} alt={doll.name} style={{ width: "100%", borderRadius: "8px", marginBottom: "15px" }} />
            <h3 style={{ fontSize: "1.2rem", marginBottom: "5px" }}>{doll.name}</h3>
            <p style={{ fontSize: "1rem", marginBottom: "10px", color: "#555" }}>${doll.price}</p>
            <button
              onClick={() => setPurchase(doll.id)}
              style={{
                padding: "10px 20px",
                backgroundColor: "#ff6f61",
                color: "#fff",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Purchase
            </button>
            {purchase === doll.id && (
              <div style={{
                marginTop: "10px",
                padding: "5px",
                backgroundColor: "#d4ffd4",
                borderRadius: "5px",
                fontSize: "0.9rem",
                color: "#2d7a2d"
              }}>
                Purchased!
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}

export default Partnerships;
