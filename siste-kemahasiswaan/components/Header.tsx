"use client";

export default function Header({ title }: { title: string }) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-8 py-4 mb-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        <div className="flex items-center space-x-4">
          <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors">
            Notifikasi
          </button>
          <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 transition-colors">
            Pengaturan
          </button>
        </div>
      </div>
    </header>
  );
}
