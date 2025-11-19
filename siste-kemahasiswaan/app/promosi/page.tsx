"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable from "@/components/DataTable";
import { useState } from "react";

export default function PromosiPage() {
  const [data] = useState([
    {
      judul: "Open House Universitas 2025",
      tanggal: "25 Nov 2025",
      target: "Calon Mahasiswa",
      media: "Instagram, Website",
      status: "Aktif",
    },
    {
      judul: "Webinar Beasiswa Luar Negeri",
      tanggal: "30 Nov 2025",
      target: "Mahasiswa Aktif",
      media: "Zoom, Instagram",
      status: "Terjadwal",
    },
    {
      judul: "Campus Tour Virtual",
      tanggal: "5 Des 2025",
      target: "Calon Mahasiswa",
      media: "YouTube, TikTok",
      status: "Terjadwal",
    },
    {
      judul: "Info Session Program Studi Baru",
      tanggal: "10 Des 2025",
      target: "Umum",
      media: "Website, Facebook",
      status: "Draft",
    },
  ]);

  const columns = [
    { key: "judul", label: "Judul Promosi" },
    { key: "tanggal", label: "Tanggal" },
    { key: "target", label: "Target Audiens" },
    { key: "media", label: "Media" },
    { key: "status", label: "Status" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Header title="Data Promosi" />
        <div className="px-8 py-6">
          <DataTable
            columns={columns}
            data={data}
            onAdd={() => alert("Tambah promosi baru")}
            onEdit={(item) => alert(`Edit: ${item.judul}`)}
            onDelete={(item) => confirm(`Hapus promosi ${item.judul}?`)}
          />
        </div>
      </main>
    </div>
  );
}
