"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable from "@/components/DataTable";
import { useState } from "react";

export default function SurveyMahasiswaBaruPage() {
  const [data] = useState([
    {
      judul: "Survey Kepuasan Mahasiswa Baru 2025",
      periode: "Agustus 2025",
      responden: "450 / 500",
      status: "Berlangsung",
      tingkatRespon: "90%",
    },
    {
      judul: "Survey Orientasi Kampus",
      periode: "September 2025",
      responden: "380 / 500",
      status: "Berlangsung",
      tingkatRespon: "76%",
    },
    {
      judul: "Survey Fasilitas Kampus",
      periode: "Oktober 2025",
      responden: "500 / 500",
      status: "Selesai",
      tingkatRespon: "100%",
    },
  ]);

  const columns = [
    { key: "judul", label: "Judul Survey" },
    { key: "periode", label: "Periode" },
    { key: "responden", label: "Responden" },
    { key: "tingkatRespon", label: "Tingkat Respon" },
    { key: "status", label: "Status" },
  ];

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Header title="Survey Mahasiswa Baru" />
        <div className="px-8 py-6">
          <DataTable
            columns={columns}
            data={data}
            onAdd={() => alert("Buat survey baru")}
            onEdit={(item) => alert(`Edit: ${item.judul}`)}
            onDelete={(item) => confirm(`Hapus survey ${item.judul}?`)}
          />
        </div>
      </main>
    </div>
  );
}
