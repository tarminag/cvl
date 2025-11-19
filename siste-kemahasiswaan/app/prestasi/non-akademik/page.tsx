"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable from "@/components/DataTable";
import { useState } from "react";

export default function PrestasiNonAkademikPage() {
  const [data] = useState([
    {
      nama: "Budi Santoso",
      nim: "2020015",
      prestasi: "Juara 1 Futsal Antar Universitas",
      tingkat: "Regional",
      tahun: "2025",
      cabang: "Olahraga",
    },
    {
      nama: "Dewi Lestari",
      nim: "2022045",
      prestasi: "Juara 2 Lomba Tari Tradisional",
      tingkat: "Nasional",
      tahun: "2025",
      cabang: "Seni & Budaya",
    },
    {
      nama: "Eko Prasetyo",
      nim: "2021078",
      prestasi: "Best Startup Pitch Competition",
      tingkat: "Nasional",
      tahun: "2025",
      cabang: "Kewirausahaan",
    },
  ]);

  const columns = [
    { key: "nama", label: "Nama Mahasiswa" },
    { key: "nim", label: "NIM" },
    { key: "prestasi", label: "Prestasi" },
    { key: "tingkat", label: "Tingkat" },
    { key: "tahun", label: "Tahun" },
    { key: "cabang", label: "Cabang" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Header title="Prestasi Non-Akademik" />
        <div className="px-8 py-6">
          <DataTable
            columns={columns}
            data={data}
            onAdd={() => alert("Tambah prestasi non-akademik")}
            onEdit={(item) => alert(`Edit: ${item.nama}`)}
            onDelete={(item) => confirm(`Hapus prestasi ${item.nama}?`)}
          />
        </div>
      </main>
    </div>
  );
}
