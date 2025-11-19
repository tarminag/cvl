"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable from "@/components/DataTable";
import { useState } from "react";

export default function KKNTematikPage() {
  const [data] = useState([
    {
      kelompok: "KKN-T-01",
      tema: "Pemberdayaan UMKM Digital",
      lokasi: "Kota Bandung",
      dpl: "Dr. Rina Kusuma",
      jumlah: "20 Mahasiswa",
      periode: "Feb - Mar 2025",
      status: "Berlangsung",
    },
    {
      kelompok: "KKN-T-02",
      tema: "Edukasi Kesehatan Masyarakat",
      lokasi: "Kab. Garut",
      dpl: "Dr. Hendra Wijaya",
      jumlah: "22 Mahasiswa",
      periode: "Apr - Mei 2025",
      status: "Persiapan",
    },
    {
      kelompok: "KKN-T-03",
      tema: "Konservasi Lingkungan",
      lokasi: "Kab. Sukabumi",
      dpl: "Prof. Dewi Sartika",
      jumlah: "18 Mahasiswa",
      periode: "Jun - Jul 2025",
      status: "Perencanaan",
    },
  ]);

  const columns = [
    { key: "kelompok", label: "Kelompok" },
    { key: "tema", label: "Tema" },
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
        <Header title="Data KKN Tematik" />
        <div className="px-8 py-6">
          <DataTable
            columns={columns}
            data={data}
            onAdd={() => alert("Tambah kelompok KKN Tematik")}
            onEdit={(item) => alert(`Edit: ${item.kelompok}`)}
            onDelete={(item) => confirm(`Hapus ${item.kelompok}?`)}
          />
        </div>
      </main>
    </div>
  );
}
