// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "./assets/vite.svg";
// import heroImg from "./assets/hero.png";
import "./App.css";
import TableItem from "./TableItem";

function App() {
  const dataSiswa = [
    { nama: "Ahmad", nilai_pekanan: 80, nilai_bulanan: 85, nilai_akhir: 82, kehadiran: 90},
    { nama: "Siti", nilai_pekanan: 70, nilai_bulanan: 65, nilai_akhir: 68, kehadiran: 85},
    { nama: "Umar", nilai_pekanan: 90, nilai_bulanan: 92, nilai_akhir: 91, kehadiran: 75},
    { nama: "Fatimah", nilai_pekanan: 88, nilai_bulanan: 85, nilai_akhir: 86, kehadiran: 100}
  ];

  return (

      <table border="1">
        <thead>
          <tr>
            <th>Nama Siswa</th>
            <th>Nilai Pekanan</th>
            <th>Nilai Bulanan</th>
            <th>Nilai Akhir</th>
            <th>Kehadiran</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {
            dataSiswa.map((siswa, index) => (
              <TableItem key={index} {...siswa} />
            ))
          }
        </tbody>
      </table>
    
  );
}

export default App;