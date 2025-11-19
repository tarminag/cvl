"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface MenuItem {
  name: string;
  path: string;
  submenu?: { name: string; path: string }[];
}

const menuItems: MenuItem[] = [
  { name: "Dashboard", path: "/" },
  { name: "Data Mahasiswa", path: "/mahasiswa" },
  { name: "Beasiswa", path: "/beasiswa" },
  { name: "Promosi", path: "/promosi" },
  {
    name: "Data KKN",
    path: "/kkn",
    submenu: [
      { name: "Data Reguler", path: "/kkn/reguler" },
      { name: "Data Tematik", path: "/kkn/tematik" },
    ],
  },
  {
    name: "Kegiatan Mahasiswa",
    path: "/kegiatan",
    submenu: [
      { name: "Protokoler", path: "/kegiatan/protokoler" },
      { name: "Proker", path: "/kegiatan/proker" },
      { name: "RAB", path: "/kegiatan/rab" },
      { name: "Laporan Kegiatan", path: "/kegiatan/laporan" },
    ],
  },
  {
    name: "Prestasi Mahasiswa",
    path: "/prestasi",
    submenu: [
      { name: "Prestasi Akademik", path: "/prestasi/akademik" },
      { name: "Prestasi Non-Akademik", path: "/prestasi/non-akademik" },
    ],
  },
  {
    name: "Survey",
    path: "/survey",
    submenu: [
      { name: "Mahasiswa Baru", path: "/survey/mahasiswa-baru" },
      { name: "Alumni", path: "/survey/alumni" },
    ],
  },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<string[]>([]);

  const toggleMenu = (menuName: string) => {
    setOpenMenus((prev) =>
      prev.includes(menuName)
        ? prev.filter((name) => name !== menuName)
        : [...prev, menuName]
    );
  };

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <aside className="w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white min-h-screen fixed left-0 top-0 shadow-xl">
      <div className="p-6 border-b border-blue-700">
        <h1 className="text-2xl font-bold">SISTE</h1>
        <p className="text-xs text-blue-200 mt-1">Sistem Informasi Kemahasiswaan</p>
      </div>

      <nav className="p-4">
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.name}>
              {item.submenu ? (
                <div>
                  <button
                    onClick={() => toggleMenu(item.name)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-between ${
                      isActive(item.path)
                        ? "bg-blue-700 text-white font-semibold"
                        : "hover:bg-blue-700/50 text-blue-100"
                    }`}
                  >
                    <span>{item.name}</span>
                    <svg
                      className={`w-4 h-4 transition-transform ${
                        openMenus.includes(item.name) ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {openMenus.includes(item.name) && (
                    <ul className="ml-4 mt-1 space-y-1">
                      {item.submenu.map((subitem) => (
                        <li key={subitem.name}>
                          <Link
                            href={subitem.path}
                            className={`block px-4 py-2 rounded-lg text-sm transition-all duration-200 ${
                              pathname === subitem.path
                                ? "bg-blue-600 text-white font-semibold"
                                : "hover:bg-blue-700/50 text-blue-100"
                            }`}
                          >
                            {subitem.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  href={item.path}
                  className={`block px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive(item.path)
                      ? "bg-blue-700 text-white font-semibold"
                      : "hover:bg-blue-700/50 text-blue-100"
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-blue-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-sm font-semibold">AD</span>
          </div>
          <div>
            <p className="text-sm font-semibold">Admin</p>
            <p className="text-xs text-blue-200">Kemahasiswaan</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
