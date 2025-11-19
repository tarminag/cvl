"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable from "@/components/DataTable";
import { useState } from "react";

export default function ProtokolerPage() {
  const [data] = useState([
    {
      kegiatan: "Wisuda Periode I 2025",
      tanggal: "15 Des 2025",
      pic: "Himpunan Mahasiswa",
      tugas: "MC, Penerima Tamu",
      jumlah: "10 Mahasiswa",
      status: "Terjadwal",
    },
    {
      kegiatan: "Dies Natalis Universitas",
      tanggal: "20 Des 2025",
      pic: "BEM Universitas",
      tugas: "Protokol, Dokumentasi",
      jumlah: "15 Mahasiswa",
      status: "Persiapan",
    },
    {
      kegiatan: "Seminar Nasional",
      tanggal: "10 Jan 2026",
      pic: "Fakultas Teknik",
      tugas: "Penerima Tamu, Usher",
      jumlah: "12 Mahasiswa",
      status: "Perencanaan",
    },
  ]);

  const columns = [
    { key: "kegiatan", label: "Nama Kegiatan" },
    { key: "tanggal", label: "Tanggal" },
    { key: "pic", label: "PIC" },
    { key: "tugas", label: "Tugas Protokoler" },
    { key: "jumlah", label: "Jumlah Petugas" },
    { key: "status", label: "Status" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Header title="Protokoler Kegiatan" />
        <div className="px-8 py-6">
          <DataTable
            columns={columns}
            data={data}
            onAdd={() => alert("Tambah data protokoler")}
            onEdit={(item) => alert(`Edit: ${item.kegiatan}`)}
            onDelete={(item) => confirm(`Hapus ${item.kegiatan}?`)}
          />
        </div>
      </main>
    </div>
  );
}
