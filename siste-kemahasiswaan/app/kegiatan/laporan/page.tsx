"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable from "@/components/DataTable";
import { useState } from "react";

export default function LaporanKegiatanPage() {
  const [data] = useState([
    {
      kegiatan: "Bakti Sosial Ramadhan",
      tanggal: "15 Mar 2025",
      organisasi: "BEM Fakultas",
      peserta: "150 Orang",
      laporan: "Sudah Upload",
      status: "Disetujui",
    },
    {
      kegiatan: "Workshop Soft Skills",
      tanggal: "20 Apr 2025",
      organisasi: "Himpunan Mahasiswa",
      peserta: "80 Orang",
      laporan: "Sudah Upload",
      status: "Review",
    },
    {
      kegiatan: "Seminar Nasional",
      tanggal: "10 Mei 2025",
      organisasi: "Fakultas Teknik",
      peserta: "200 Orang",
      laporan: "Belum Upload",
      status: "Pending",
    },
  ]);

  const columns = [
    { key: "kegiatan", label: "Nama Kegiatan" },
    { key: "tanggal", label: "Tanggal" },
    { key: "organisasi", label: "Organisasi" },
    { key: "peserta", label: "Jumlah Peserta" },
    { key: "laporan", label: "Status Laporan" },
    { key: "status", label: "Status Verifikasi" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Header title="Laporan Kegiatan" />
        <div className="px-8 py-6">
          <DataTable
            columns={columns}
            data={data}
            onAdd={() => alert("Upload laporan kegiatan")}
            onEdit={(item) => alert(`Edit laporan: ${item.kegiatan}`)}
            onDelete={(item) => confirm(`Hapus laporan ${item.kegiatan}?`)}
          />
        </div>
      </main>
    </div>
  );
}
