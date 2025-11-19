"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable from "@/components/DataTable";
import { useState } from "react";

export default function MahasiswaPage() {
  const [data] = useState([
    {
      nim: "2021001",
      nama: "Ahmad Fauzi",
      jurusan: "Teknik Informatika",
      angkatan: "2021",
      status: "Aktif",
    },
    {
      nim: "2021002",
      nama: "Siti Nurhaliza",
      jurusan: "Sistem Informasi",
      angkatan: "2021",
      status: "Aktif",
    },
    {
      nim: "2020015",
      nama: "Budi Santoso",
      jurusan: "Teknik Elektro",
      angkatan: "2020",
      status: "Aktif",
    },
    {
      nim: "2022045",
      nama: "Dewi Lestari",
      jurusan: "Manajemen",
      angkatan: "2022",
      status: "Aktif",
    },
    {
      nim: "2021078",
      nama: "Eko Prasetyo",
      jurusan: "Akuntansi",
      angkatan: "2021",
      status: "Cuti",
    },
  ]);

  const columns = [
    { key: "nim", label: "NIM" },
    { key: "nama", label: "Nama Lengkap" },
    { key: "jurusan", label: "Jurusan" },
    { key: "angkatan", label: "Angkatan" },
    { key: "status", label: "Status" },
  ];

  const handleAdd = () => {
    alert("Fitur tambah data mahasiswa");
  };

  const handleEdit = (item: any) => {
    alert(`Edit data: ${item.nama}`);
  };

  const handleDelete = (item: any) => {
    if (confirm(`Hapus data ${item.nama}?`)) {
      alert("Data dihapus");
    }
  };

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Header title="Data Mahasiswa" />
        <div className="px-8 py-6">
          <DataTable
            columns={columns}
            data={data}
            onAdd={handleAdd}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>
      </main>
    </div>
  );
}
