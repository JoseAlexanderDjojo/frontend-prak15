'use client';

import React from 'react';

export default function CollectionPage() {
  // Data Dummy Sepatu untuk Koleksi
  const shoes = [
    { 
      id: 1, 
      name: "Jordan 1 high retro", 
      price: "Rp 2.500.000", 
      category: "Sneakers", 
      // Link gambar asli dari user
      img: "https://awsimages.detik.net.id/visual/2020/07/30/nike-air-jordan-dok-nike-2_169.jpeg?w=650" 
    },
    { 
      id: 2, 
      name: "Nike p6000", 
      price: "Rp 1.200.000", 
      category: "Sport", 
      img: "https://images.tokopedia.net/img/cache/700/VqbcmM/2024/1/31/90a0b052-37f3-4e59-8b90-92217eb4a45d.jpg"
    },
    { 
      id: 3, 
      name: "Nike Dunk Low", 
      price: "Rp 1.500.000", 
      category: "Sport", 
      img: "https://bekasi.terkini.id/assets/images/2024/01/bekasiterkini_download-1.jpeg" 
    },
    { 
      id: 4, 
      name: "Puma Speed Cat", 
      price: "Rp 2.000.000", 
      category: "Sport", 
      img: "https://images.jdsports.id/i/jpl/jd_398846-02_a?w=700&resmode=sharp&qlt=70&fmt=webp" 
    },
    { 
      id: 5, 
      name: "Puma Palermo", 
      price: "Rp 1.100.000", 
      category: "Sneakers", 
      img: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/396463/11/sv01/fnd/IDN/fmt/png/Sepatu-Sneaker-Palermo" 
    },
    { 
      id: 6, 
      name: "Puma Suede", 
      price: "Rp 1.200.000", 
      category: "Formal", 
      img: "https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa,w_2000,h_2000/global/399781/01/sv01/fnd/IDN/fmt/png/Sepatu-Sneaker-Suede-Classic-Unisex" 
    },
    { 
      id: 7, 
      name: "NMD R1 Purple", 
      price: "Rp 1.500.000", 
      category: "Sneakers", 
      img: "https://img.ncrsport.com/img/storage/large/BD7752-1.jpg" 
    },
    { 
      id: 8, 
      name: "NMD Ultraboost", 
      price: "Rp 2.000.000", 
      category: "Runner", 
      img: "https://img.ncrsport.com/img/storage/large/EG0694-1.jpg" 
    },
    { 
      id: 9, 
      name: "Adidas Spezial", 
      price: "Rp 2.200.000", 
      category: "Sneakers", 
      img: "https://images.voila.id/pr:sharp/rs:fit:2048:0/plain/https%3A%2F%2Fassets.voila.id%2Fvoila%2Fimages%2Fproduct%2Fadidas%2F2product-BD7632-Xms-2024-08-28T1622000700.jpeg@webp" 
    },
  ];

  return (
    <div className="min-vh-100 bg-light">
      {/* Navbar Konsisten */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">
          {/* Menggunakan tag <a> standar pengganti Link untuk preview */}
          <a className="navbar-brand fw-bold" href="/">UrbanKicks</a>
          <div className="ms-auto">
            <a href="/" className="btn btn-outline-light btn-sm">
              <i className="bi bi-arrow-left"></i> Kembali ke Home
            </a>
          </div>
        </div>
      </nav>

      <main className="container">
        <div className="text-center mb-5">
          <h1 className="display-6 fw-bold">Koleksi Lengkap</h1>
          <p className="text-muted">Pilih gaya favoritmu hari ini</p>
        </div>

        <div className="row g-4">
          {shoes.map((shoe) => (
            <div key={shoe.id} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 overflow-hidden">
                
                {/* PENTING: Bagian ini yang menampilkan Gambar */}
                <div style={{ height: '250px', overflow: 'hidden' }}>
                  <img 
                    src={shoe.img} 
                    className="card-img-top w-100 h-100 object-fit-cover" 
                    alt={shoe.name}
                    // referrerPolicy membantu melewati proteksi hotlinking sederhana dari beberapa website
                    referrerPolicy="no-referrer"
                    // Fallback jika link rusak - membutuhkan 'use client'
                    onError={(e) => {
                      e.currentTarget.onerror = null; 
                      e.currentTarget.src = "https://placehold.co/400x300?text=Link+Rusak";
                    }}
                  />
                </div>
                
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title fw-bold mb-0">{shoe.name}</h5>
                    <span className="badge bg-secondary">{shoe.category}</span>
                  </div>
                  <p className="card-text text-primary fs-5 fw-bold">{shoe.price}</p>
                  <p className="card-text text-muted small">
                    Desain ergonomis dengan bahan berkualitas tinggi untuk kenyamanan maksimal.
                  </p>
                </div>
                
                <div className="card-footer bg-white border-top-0 pb-4 pt-0">
                  <a href={`/collection/${shoe.id}`} className="btn btn-dark w-100">
                    Lihat Detail
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="mt-5 py-4 bg-white text-center text-muted border-top">
        <small>&copy; 2024 UrbanKicks Project</small>
      </footer>
    </div>
  );
}