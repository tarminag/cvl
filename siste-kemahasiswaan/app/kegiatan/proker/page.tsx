"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable from "@/components/DataTable";
import { useState } from "react";

export default function ProkerPage() {
  const [data] = useState([
    {
      program: "Bakti Sosial Ramadhan",
      organisasi: "BEM Fakultas",
      tanggal: "15 Mar 2025",
      target: "Masyarakat Umum",
      anggaran: "Rp 15.000.000",
      status: "Disetujui",
    },
    {
      program: "Workshop Soft Skills",
      organisasi: "Himpunan Mahasiswa",
      tanggal: "20 Apr 2025",
      target: "Mahasiswa",
      anggaran: "Rp 8.000.000",
      status: "Proses Review",
    },
    {
      program: "Kompetisi Inovasi Teknologi",
      organisasi: "UKM Robotika",
      tanggal: "5 Mei 2025",
      target: "Mahasiswa Se-Indonesia",
      anggaran: "Rp 25.000.000",
      status: "Draft",
    },
  ]);

  const columns = [
    { key: "program", label: "Nama Program" },
    { key: "organisasi", label: "Organisasi" },
    { key: "tanggal", label: "Tanggal Pelaksanaan" },
    { key: "target", label: "Target Peserta" },
    { key: "anggaran", label: "Anggaran" },
    { key: "status", label: "Status" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Header title="Program Kerja (Proker)" />
        <div className="px-8 py-6">
          <DataTable
            columns={columns}
            data={data}
            onAdd={() => alert("Tambah program kerja")}
            onEdit={(item) => alert(`Edit: ${item.program}`)}
            onDelete={(item) => confirm(`Hapus ${item.program}?`)}
          />
        </div>
      </main>
    </div>
  );
}
