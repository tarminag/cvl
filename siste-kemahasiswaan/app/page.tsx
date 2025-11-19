import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatsCard from "@/components/StatsCard";

export default function Dashboard() {
  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 ml-64 bg-gray-50 min-h-screen">
        <Header title="Dashboard" />
        <div className="px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatsCard
              title="Total Mahasiswa"
              value="2,543"
              icon="👥"
              color="blue"
            />
            <StatsCard
              title="Penerima Beasiswa"
              value="342"
              icon="🎓"
              color="green"
            />
            <StatsCard
              title="Kegiatan Aktif"
              value="28"
              icon="📅"
              color="yellow"
            />
            <StatsCard
              title="Prestasi Tahun Ini"
              value="156"
              icon="🏆"
              color="purple"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Kegiatan Terbaru
              </h3>
              <div className="space-y-4">
                {[
                  {
                    title: "Seminar Nasional Teknologi",
                    date: "15 Nov 2025",
                    status: "Berlangsung",
                  },
                  {
                    title: "Workshop Kewirausahaan",
                    date: "18 Nov 2025",
                    status: "Akan Datang",
                  },
                  {
                    title: "Lomba Karya Ilmiah",
                    date: "20 Nov 2025",
                    status: "Akan Datang",
                  },
                ].map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="font-semibold text-gray-800">
                        {activity.title}
                      </p>
                      <p className="text-sm text-gray-600">{activity.date}</p>
                    </div>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">
                      {activity.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                Prestasi Terbaru
              </h3>
              <div className="space-y-4">
                {[
                  {
                    name: "Ahmad Fauzi",
                    achievement: "Juara 1 Olimpiade Matematika",
                    level: "Nasional",
                  },
                  {
                    name: "Siti Nurhaliza",
                    achievement: "Best Paper Award",
                    level: "Internasional",
                  },
                  {
                    name: "Budi Santoso",
                    achievement: "Juara 2 Hackathon",
                    level: "Regional",
                  },
                ].map((prestasi, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div>
                      <p className="font-semibold text-gray-800">
                        {prestasi.name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {prestasi.achievement}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold">
                      {prestasi.level}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
