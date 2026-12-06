import { useEffect, useMemo, useState } from "react";
import KartuServis from "./KartuServis";
import { filterDaftarServis } from "../utils/servisUtils";

const UKURAN_HALAMAN = 6;
const FILTER_OPTIONS = ["Semua", "Konvensional", "Listrik", "Dijadwalkan", "Selesai"];

/**
 * Komponen 5: DaftarServis
 * Wadah render koleksi data servis menggunakan Array.prototype.map() dengan unique key,
 * dilengkapi fitur filter kategori, pencarian dengan debounce 300ms, useMemo, serta paginasi "Load More".
 * @param {{
 *   daftarServis: Array,
 *   onHapusServis: Function,
 *   onToggleStatus: Function,
 *   onResetSampel: Function
 * }} props
 */
export default function DaftarServis({
  daftarServis,
  onHapusServis,
  onToggleStatus,
  onResetSampel,
}) {
  const [filterAktif, setFilterAktif] = useState("Semua");
  const [kataKunci, setKataKunci] = useState("");
  const [kataKunciDebounce, setKataKunciDebounce] = useState("");
  const [batasTampil, setBatasTampil] = useState(UKURAN_HALAMAN);

  // Debouncing input pencarian 300ms agar filter tidak berjalan pada setiap ketikan
  useEffect(() => {
    const timer = setTimeout(() => {
      setKataKunciDebounce(kataKunci);
      setBatasTampil(UKURAN_HALAMAN);
    }, 300);
    return () => clearTimeout(timer);
  }, [kataKunci]);

  const handleUbahFilter = (opt) => {
    setFilterAktif(opt);
    setBatasTampil(UKURAN_HALAMAN);
  };

  const itemTerfilter = useMemo(
    () => filterDaftarServis(daftarServis, filterAktif, kataKunciDebounce),
    [daftarServis, filterAktif, kataKunciDebounce]
  );

  const itemDitampilkan = useMemo(
    () => itemTerfilter.slice(0, batasTampil),
    [itemTerfilter, batasTampil]
  );

  const masihAdaData = itemTerfilter.length > batasTampil;

  return (
    <section className="list-section">
      <div className="list-header">
        <div>
          <h2 className="section-title">Daftar Jadwal Servis</h2>
          <p className="section-desc">
            Menampilkan antrean servis yang terdaftar di bengkel mitra ({itemDitampilkan.length} dari {itemTerfilter.length} item).
          </p>
        </div>

        {daftarServis.length > 0 && (
          <div className="list-controls">
            <input
              type="search"
              className="form-input search-input"
              placeholder="Cari motor, plat, layanan, bengkel..."
              aria-label="Cari jadwal servis"
              value={kataKunci}
              onChange={(e) => setKataKunci(e.target.value)}
            />
            <div className="filter-group">
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  className={`btn-filter ${filterAktif === opt ? "filter-active" : ""}`}
                  onClick={() => handleUbahFilter(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Conditional Rendering jika data kosong */}
      {daftarServis.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
          </div>
          <h3 className="empty-title">Belum ada data jadwal servis Bengkelin</h3>
          <p className="empty-desc">
            Silakan masukkan data kendaraan dan layanan pada formulir di atas untuk menjadwalkan servis baru.
          </p>
          {onResetSampel && (
            <button
              type="button"
              className="btn-secondary"
              onClick={onResetSampel}
            >
              Muat Ulang Data Sampel
            </button>
          )}
        </div>
      ) : itemTerfilter.length === 0 ? (
        <div className="empty-filter-state">
          <p>
            Tidak ada data servis yang sesuai dengan filter &ldquo;{filterAktif}&rdquo;
            {kataKunciDebounce ? ` dan pencarian "${kataKunciDebounce}"` : ""}.
          </p>
          <button
            type="button"
            className="btn-link"
            onClick={() => {
              setFilterAktif("Semua");
              setKataKunci("");
              setKataKunciDebounce("");
            }}
          >
            Reset Filter ke Semua
          </button>
        </div>
      ) : (
        <>
          <div className="cards-grid">
            {itemDitampilkan.map((servis) => (
              <KartuServis
                key={servis.id}
                servis={servis}
                onHapusServis={onHapusServis}
                onToggleStatus={onToggleStatus}
              />
            ))}
          </div>

          {masihAdaData && (
            <div className="load-more-wrapper">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setBatasTampil((prev) => prev + UKURAN_HALAMAN)}
              >
                Muat Lebih Banyak ({itemTerfilter.length - itemDitampilkan.length} tersisa)
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
