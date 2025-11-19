"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable from "@/components/DataTable";
import { useState } from "react";

export default function KKNRegulerPage() {
  const [data] = useState([
    {
      kelompok: "KKN-R-01",
      lokasi: "Desa Sukamaju, Kec. Cianjur",
      dpl: "Dr. Ahmad Hidayat",
      jumlah: "25 Mahasiswa",
      periode: "Jan - Feb 2025",
      status: "Selesai",
    },
    {
      kelompok: "KKN-R-02",
      lokasi: "Desa Mekar Sari, Kec. Bandung",
      dpl: "Prof. Siti Aminah",
      jumlah: "30 Mahasiswa",
      periode: "Mar - Apr 2025",
      status: "Berlangsung",
    },
    {
      kelompok: "KKN-R-03",
      lokasi: "Desa Cibodas, Kec. Bogor",
      dpl: "Dr. Budi Prasetyo",
      jumlah: "28 Mahasiswa",
      periode: "Mei - Jun 2025",
      status: "Persiapan",
    },
  ]);

  const columns = [
    { key: "kelompok", label: "Kelompok" },
    { key: "lokasi", label: "Lokasi" },
    { key: "dpl", label: "Dosen Pembimbing" },
    { key: "jumlah", label: "Jumlah Peserta" },
    { key: "periode", label: "Periode" },
    { key: "status", label: "Status" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Header title="Data KKN Reguler" />
        <div className="px-8 py-6">
          <DataTable
            columns={columns}
            data={data}
            onAdd={() => alert("Tambah kelompok KKN Reguler")}
            onEdit={(item) => alert(`Edit: ${item.kelompok}`)}
            onDelete={(item) => confirm(`Hapus ${item.kelompok}?`)}
          />
        </div>
      </main>
    </div>
  );
}
