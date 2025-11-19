"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable from "@/components/DataTable";
import { useState } from "react";

export default function RABPage() {
  const [data] = useState([
    {
      kegiatan: "Bakti Sosial Ramadhan",
      organisasi: "BEM Fakultas",
      totalAnggaran: "Rp 15.000.000",
      realisasi: "Rp 14.500.000",
      sisa: "Rp 500.000",
      status: "Selesai",
    },
    {
      kegiatan: "Workshop Soft Skills",
      organisasi: "Himpunan Mahasiswa",
      totalAnggaran: "Rp 8.000.000",
      realisasi: "Rp 5.000.000",
      sisa: "Rp 3.000.000",
      status: "Berlangsung",
    },
    {
      kegiatan: "Kompetisi Inovasi Teknologi",
      organisasi: "UKM Robotika",
      totalAnggaran: "Rp 25.000.000",
      realisasi: "Rp 0",
      sisa: "Rp 25.000.000",
      status: "Belum Dimulai",
    },
  ]);

  const columns = [
    { key: "kegiatan", label: "Nama Kegiatan" },
    { key: "organisasi", label: "Organisasi" },
    { key: "totalAnggaran", label: "Total Anggaran" },
    { key: "realisasi", label: "Realisasi" },
    { key: "sisa", label: "Sisa Anggaran" },
    { key: "status", label: "Status" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Header title="Rencana Anggaran Biaya (RAB)" />
        <div className="px-8 py-6">
          <DataTable
            columns={columns}
            data={data}
            onAdd={() => alert("Tambah RAB")}
            onEdit={(item) => alert(`Edit RAB: ${item.kegiatan}`)}
            onDelete={(item) => confirm(`Hapus RAB ${item.kegiatan}?`)}
          />
        </div>
      </main>
    </div>
  );
}
