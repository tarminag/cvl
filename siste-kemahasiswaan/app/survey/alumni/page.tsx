"use client";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DataTable from "@/components/DataTable";
import { useState } from "react";

export default function SurveyAlumniPage() {
  const [data] = useState([
    {
      judul: "Tracer Study Alumni 2024",
      periode: "Jan - Mar 2025",
      responden: "850 / 1200",
      status: "Berlangsung",
      tingkatRespon: "71%",
    },
    {
      judul: "Survey Kepuasan Alumni",
      periode: "Apr - Jun 2025",
      responden: "320 / 500",
      status: "Berlangsung",
      tingkatRespon: "64%",
    },
    {
      judul: "Survey Karir Alumni 2023",
      periode: "Jul - Sep 2024",
      responden: "1100 / 1100",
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
        <Header title="Survey Alumni" />
        <div className="px-8 py-6">
          <DataTable
            columns={columns}
            data={data}
            onAdd={() => alert("Buat survey alumni")}
            onEdit={(item) => alert(`Edit: ${item.judul}`)}
            onDelete={(item) => confirm(`Hapus survey ${item.judul}?`)}
          />
        </div>
      </main>
    </div>
  );
}
