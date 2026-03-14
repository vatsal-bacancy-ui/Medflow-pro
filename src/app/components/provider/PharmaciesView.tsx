import { useState } from "react";
import {
  Search,
  Building2,
  Phone,
  Clock,
  MapPin,
  FileText,
} from "lucide-react";
import { useData } from "../../context/DataContext";

export function PharmaciesView() {
  const { pharmacies, prescriptions } = useData();
  const [search, setSearch] = useState("");

  const filtered = pharmacies.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.address.toLowerCase().includes(search.toLowerCase())
  );

  const typeColors: Record<string, string> = {
    retail: "bg-blue-100 text-blue-700",
    hospital: "bg-purple-100 text-purple-700",
    "mail-order": "bg-orange-100 text-orange-700",
  };

  return (
    <div>
      <h1 className="text-[26px] text-gray-900 mb-6" style={{ fontWeight: 700 }}>Pharmacy Routing</h1>
      <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 mb-6 max-w-md">
        <Search className="w-4 h-4 text-gray-400" />
        <input type="text" placeholder="Search pharmacies..." value={search} onChange={(e) => setSearch(e.target.value)} className="bg-transparent text-[13px] outline-none w-full text-gray-700 placeholder:text-gray-400" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        {filtered.map((pharmacy) => {
          const rxCount = prescriptions.filter((rx) => rx.pharmacyId === pharmacy.id).length;
          const pendingCount = prescriptions.filter((rx) => rx.pharmacyId === pharmacy.id && (rx.status === "pending" || rx.status === "sent")).length;
          return (
            <div key={pharmacy.id} className="bg-white rounded-2xl p-5 hover:shadow-md transition-all">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center"><Building2 className="w-6 h-6 text-emerald-600" /></div>
                  <div>
                    <p className="text-[15px] text-gray-900" style={{ fontWeight: 600 }}>{pharmacy.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-[11px] px-2 py-0.5 rounded-full ${typeColors[pharmacy.type]}`} style={{ fontWeight: 500 }}>{pharmacy.type}</span>
                      <span className={`text-[11px] px-2 py-0.5 rounded-full ${pharmacy.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-500"}`} style={{ fontWeight: 500 }}>{pharmacy.status}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2 text-[12px] text-gray-500 mb-4">
                <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-gray-400" />{pharmacy.address}</div>
                <div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-gray-400" />{pharmacy.phone} · Fax: {pharmacy.fax}</div>
                <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-gray-400" />{pharmacy.hours}</div>
              </div>
              <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
                <div className="flex items-center gap-1.5"><FileText className="w-3.5 h-3.5 text-blue-500" /><span className="text-[12px] text-gray-600">{rxCount} total Rx</span></div>
                {pendingCount > 0 && (<div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" /><span className="text-[12px] text-yellow-600" style={{ fontWeight: 500 }}>{pendingCount} pending</span></div>)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
