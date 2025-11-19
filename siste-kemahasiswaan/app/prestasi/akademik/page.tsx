"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable from "@/components/DataTable";
import { useState } from "react";

export default function PrestasiAkademikPage() {
  const [data] = useState([
    {
      nama: "Ahmad Fauzi",
      nim: "2021001",
      prestasi: "Juara 1 Olimpiade Matematika",
      tingkat: "Nasional",
      tahun: "2025",
      penghargaan: "Medali Emas + Sertifikat",
    },
    {
      nama: "Siti Nurhaliza",
      nim: "2021002",
      prestasi: "Best Paper Award",
      tingkat: "Internasional",
      tahun: "2025",
      penghargaan: "Sertifikat + USD 500",
    },
    {
      nama: "Rina Kusuma",
      nim: "2020045",
      prestasi: "Juara 2 Debat Bahasa Inggris",
      tingkat: "Regional",
      tahun: "2025",
      penghargaan: "Piala + Sertifikat",
    },
  ]);

  const columns = [
    { key: "nama", label: "Nama Mahasiswa" },
    { key: "nim", label: "NIM" },
    { key: "prestasi", label: "Prestasi" },
    { key: "tingkat", label: "Tingkat" },
    { key: "tahun", label: "Tahun" },
    { key: "penghargaan", label: "Penghargaan" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Header title="Prestasi Akademik" />
        <div className="px-8 py-6">
          <DataTable
            columns={columns}
            data={data}
            onAdd={() => alert("Tambah prestasi akademik")}
            onEdit={(item) => alert(`Edit: ${item.nama}`)}
            onDelete={(item) => confirm(`Hapus prestasi ${item.nama}?`)}
          />
        </div>
      </main>
    </div>
  );
}
