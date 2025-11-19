"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable from "@/components/DataTable";
import { useState } from "react";

export default function BeasiswaPage() {
  const [data] = useState([
    {
      nama: "Ahmad Fauzi",
      nim: "2021001",
      jenis: "Beasiswa Prestasi",
      periode: "2025/2026",
      nominal: "Rp 5.000.000",
      status: "Aktif",
    },
    {
      nama: "Siti Nurhaliza",
      nim: "2021002",
      jenis: "Beasiswa KIP-K",
      periode: "2025/2026",
      nominal: "Rp 12.000.000",
      status: "Aktif",
    },
    {
      nama: "Dewi Lestari",
      nim: "2022045",
      jenis: "Beasiswa PPA",
      periode: "2025/2026",
      nominal: "Rp 4.000.000",
      status: "Aktif",
    },
    {
      nama: "Rina Wijaya",
      nim: "2020088",
      jenis: "Beasiswa Unggulan",
      periode: "2025/2026",
      nominal: "Rp 8.000.000",
      status: "Proses",
    },
  ]);

  const columns = [
    { key: "nama", label: "Nama Mahasiswa" },
    { key: "nim", label: "NIM" },
    { key: "jenis", label: "Jenis Beasiswa" },
    { key: "periode", label: "Periode" },
    { key: "nominal", label: "Nominal" },
    { key: "status", label: "Status" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Header title="Data Beasiswa" />
        <div className="px-8 py-6">
          <DataTable
            columns={columns}
            data={data}
            onAdd={() => alert("Tambah data beasiswa")}
            onEdit={(item) => alert(`Edit: ${item.nama}`)}
            onDelete={(item) => confirm(`Hapus data ${item.nama}?`)}
          />
        </div>
      </main>
    </div>
  );
}
