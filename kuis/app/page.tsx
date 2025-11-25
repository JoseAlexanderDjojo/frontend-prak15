import React from 'react';
import Link from 'next/link';

export default function Home() {
  // Data Dummy Mahasiswa
  const studentInfo = {
    name: "Jose Alexander",
    nim: "535240040",
    topic: "UrbanKicks"
  };

  return (
    <>

      <div className="min-vh-100 bg-light">
        {/* Navbar Sederhana */}
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
          <div className="container">
            <a className="navbar-brand fw-bold" href="#">{studentInfo.topic}</a>
          </div>
        </nav>

        <main className="container">
          <div className="row justify-content-center align-items-center">
            
            {/* Bagian Soal 1b: Menampilkan Nama, NIM, dan Topik */}
            <div className="col-md-8 text-center mb-5">
              <div className="p-5 mb-4 bg-white rounded-3 shadow-sm border">
                <h1 className="display-5 fw-bold text-primary mb-3">Welcome to UrbanKicks</h1>
                <p className="col-md-8 fs-4 mx-auto text-muted">
                  Temukan koleksi sepatu terbaik untuk gaya hidup urban Anda.
                </p>
                
                <hr className="my-4" />
                
                <div className="card mx-auto border-primary" style={{ maxWidth: '400px' }}>
                  <div className="card-header bg-primary text-white fw-bold">
                    Student Profile
                  </div>
                  <ul className="list-group list-group-flush text-start">
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                      <span>Nama</span>
                      <span className="fw-bold">{studentInfo.name}</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                      <span>NIM</span>
                      <span className="badge bg-secondary rounded-pill">{studentInfo.nim}</span>
                    </li>
                    <li className="list-group-item d-flex justify-content-between align-items-center">
                      <span>Topik Project</span>
                      <span className="text-primary fw-bold">Toko Sepatu</span>
                    </li>
                  </ul>
                </div>

                {/* Tombol diganti menjadi Link ke halaman collection */}
                <Link href="/collection" className="btn btn-primary btn-lg mt-4 px-4 rounded-pill">
                  Mulai Belanja <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </div>

            {/* Bagian Visual Tambahan (Etalase Produk Dummy) */}
            <div className="col-12">
              <h3 className="mb-3 border-bottom pb-2">Featured Collection</h3>
              <div className="row g-4">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="col-md-4">
                    <div className="card h-100 shadow-sm border-0">
                      <div className="card-body text-center d-flex flex-column justify-content-center bg-white" style={{ height: '200px' }}>
                        <h5 className="text-muted">Shoe Image Placeholder {item}</h5>
                      </div>
                      <div className="card-footer bg-white border-top-0">
                        <h5 className="card-title">Nike Air Dummy {item}00</h5>
                        <p className="card-text text-muted">Sepatu lari yang nyaman dan stylish.</p>
                        <a href="#" className="btn btn-outline-dark w-100">Lihat Detail</a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </main>

        <footer className="mt-5 py-3 bg-dark text-white text-center">
          <p className="mb-0">&copy; 2024 {studentInfo.topic} - Created by {studentInfo.name}</p>
        </footer>
      </div>
    </>
  );
}