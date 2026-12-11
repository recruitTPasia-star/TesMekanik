const MODUL_DISC = {
  id: "DISC",
  name: "Personality System Test (DISC)",
  shortName: "Tes DISC",
  subtitle: "24 Kotak Perilaku Kerja (Most & Least)",
  durationSec: 7 * 60, // 7 Menit
  type: "disc-matrix",
  instructionHTML: `
    <p>Tes ini memetakan gaya kerja dan kecenderungan perilaku alami Anda di lingkungan profesional.</p>
    <ul style="padding-left:18px; margin:8px 0 0 0; font-size:0.9rem; line-height:1.55;">
      <li>Setiap nomor berisi 4 pernyataan dengan 2 kolom: <strong>PALING (M)</strong> dan <strong>KURANG (L)</strong>.</li>
      <li>Pilih 1 pernyataan yang <strong>PALING menggambarkan</strong> diri Anda dan 1 pernyataan yang <strong>PALING TIDAK menggambarkan</strong> diri Anda.</li>
      <li><strong>Aturan Wajib:</strong> Pilihan PALING (M) dan KURANG (L) pada nomor yang sama <u>tidak boleh pada baris yang sama</u>.</li>
    </ul>
  `,
  questions: [
    { id: 1, options: [
      { text: "Mudah bergaul, ramah", type: "I" },
      { text: "Penuh kepercayaan, percaya kepada orang lain.", type: "S" },
      { text: "Petualang, pengambil resiko", type: "D" },
      { text: "Toleran, Penuh hormat", type: "C" }
    ]},
    { id: 2, options: [
      { text: "Lembut, Pendiam", type: "S" },
      { text: "Optimis, Pengkhayal", type: "I" },
      { text: "Pusat perhatian, Mudah bersosialisasi", type: "I" },
      { text: "Pembuat perdamaian, Membawa ketenangan", type: "S" }
    ]},
    { id: 3, options: [
      { text: "Mendorong orang lain", type: "I" },
      { text: "Berjuang demi kesempurnaan", type: "C" },
      { text: "Menjadi bagian tim", type: "S" },
      { text: "Ingin mencapai tujuan", type: "D" }
    ]},
    { id: 4, options: [
      { text: "Menjadi frustasi", type: "D" },
      { text: "Memendam perasaan dalam hati", type: "S" },
      { text: "Menceritakan sisi kehidupan", type: "I" },
      { text: "Berpihak pada oposisi", type: "C" }
    ]},
    { id: 5, options: [
      { text: "Hidup, Cerewet", type: "I" },
      { text: "Bekerja dengan cepat, tekun", type: "D" },
      { text: "Mencoba mempertahankan keseimbangan", type: "S" },
      { text: "Mencoba mengikuti aturan", type: "C" }
    ]},
    { id: 6, options: [
      { text: "Mengatur waktu secara efisien", type: "C" },
      { text: "Sering terburu - buru, Merasa tertekan", type: "D" },
      { text: "Hal - hal sosial merupakan hal yang penting", type: "I" },
      { text: "Menyelesaikan apa yang telah dimulai", type: "S" }
    ]},
    { id: 7, options: [
      { text: "Menolak perubahan mendadak", type: "S" },
      { text: "Cenderung sering berjanji", type: "I" },
      { text: "Menyendiri jika dibawah tekanan", type: "C" },
      { text: "Tidak takut berkelahi", type: "D" }
    ]},
    { id: 8, options: [
      { text: "Seorang pendukung yang baik", type: "S" },
      { text: "Seorang pendengar yang baik", type: "S" },
      { text: "Seorang penganalisa yang baik", type: "C" },
      { text: "Seorang delegasi yang baik", type: "D" }
    ]},
    { id: 9, options: [
      { text: "Yang penting adalah hasil", type: "D" },
      { text: "Melakukan dengan benar, ketepatan dihitung", type: "C" },
      { text: "Buat menjadi menyenangkan", type: "I" },
      { text: "Mari melakukan bersama", type: "S" }
    ]},
    { id: 10, options: [
      { text: "Akan melakukan tanpa kontrol diri", type: "I" },
      { text: "Akan membeli berdasarkan hasrat", type: "I" },
      { text: "Akan menunggu, Tidak ada tekanan", type: "S" },
      { text: "Akan membelanjakan apa yang saya inginkan", type: "D" }
    ]},
    { id: 11, options: [
      { text: "Ramah, Mudah berteman", type: "I" },
      { text: "Unik, Bosan dengan rutinitas", type: "I" },
      { text: "Aktif merubah hal - hal", type: "D" },
      { text: "Menginginkan sesuatu yang pasti", type: "C" }
    ]},
    { id: 12, options: [
      { text: "Non Konfrontasi, Mengalah", type: "S" },
      { text: "Penuh dengan rincian", type: "C" },
      { text: "Perubahan pada menit terakhir", type: "I" },
      { text: "Penuntut, Perusak", type: "D" }
    ]},
    { id: 13, options: [
      { text: "Menginginkan kemajuan", type: "D" },
      { text: "Puas dengan beberapa hal, mudah puas", type: "S" },
      { text: "Menggambarkan perasaan secara terbuka", type: "I" },
      { text: "Rendah hati, sederhana", type: "S" }
    ]},
    { id: 14, options: [
      { text: "Tenang, Pendiam", type: "S" },
      { text: "Bahagia, Riang", type: "I" },
      { text: "Menyenangkan, Baik", type: "I" },
      { text: "Tegas, Berani", type: "D" }
    ]},
    { id: 15, options: [
      { text: "Menghabiskan waktu berharga dengan orang lain", type: "I" },
      { text: "Merencanakan masa depan, Menyiapkan diri", type: "C" },
      { text: "Perjalanan menuju petualangan baru", type: "D" },
      { text: "Mendapat penghargaan jika mencapai tujuan", type: "D" }
    ]},
    { id: 16, options: [
      { text: "Peraturan perlu ditolak", type: "D" },
      { text: "Peraturan membuat adil", type: "C" },
      { text: "Peraturan membuat bosan", type: "I" },
      { text: "Peraturan membuat aman", type: "S" }
    ]},
    { id: 17, options: [
      { text: "Pendidikan, Kebudayaan", type: "C" },
      { text: "Pencapaian, Penghargaan", type: "D" },
      { text: "Keselamatan, Keamanan", type: "S" },
      { text: "Sosial Pertemuan, Kelompok", type: "I" }
    ]},
    { id: 18, options: [
      { text: "Bertanggung jawab, Pendekatan langsung", type: "D" },
      { text: "Mudah bergaul, Antusias", type: "I" },
      { text: "Mudah ditebak, Konsisten", type: "S" },
      { text: "Waspada, Berhati - hati", type: "C" }
    ]},
    { id: 19, options: [
      { text: "Tidak mudah dikalahkan", type: "D" },
      { text: "Akan melakukan sesuai perintah mengikuti pimpinan", type: "S" },
      { text: "Riang, Ceria", type: "I" },
      { text: "Ingin segalanya teratur, Rapi", type: "C" }
    ]},
    { id: 20, options: [
      { text: "Saya akan pimpin mereka", type: "D" },
      { text: "Saya akan mengikuti", type: "S" },
      { text: "Saya akan bujuk mereka", type: "I" },
      { text: "Saya akan mendapatkan faktanya", type: "C" }
    ]},
    { id: 21, options: [
      { text: "Memikirkan orang lain dahulu", type: "S" },
      { text: "Kompetitif, Menyukai tantangan", type: "D" },
      { text: "Optimis, Positif", type: "I" },
      { text: "Berpikiran logis, Sistematis", type: "C" }
    ]},
    { id: 22, options: [
      { text: "Menyenangkan orang, Ramah", type: "I" },
      { text: "Tertawa Keras, hidup", type: "I" },
      { text: "Berani, tegas", type: "D" },
      { text: "Tenang, Pendiam", type: "S" }
    ]},
    { id: 23, options: [
      { text: "Menginginkan kekuasaan lebih", type: "D" },
      { text: "Menginginkan kesempatan baru", type: "I" },
      { text: "Menghindari konflik apapun", type: "S" },
      { text: "Menginginkan arah yang jelas", type: "C" }
    ]},
    { id: 24, options: [
      { text: "Bisa diandalkan, Bisa digantungkan", type: "S" },
      { text: "Kreatif, Unik", type: "I" },
      { text: "Berorientasi kepada hasil, inti", type: "D" },
      { text: "Memegang teguh standard tinggi, akurat", type: "C" }
    ]}
  ],
  mapDiffToScale(dim, diffVal) {
    const table = [
      { min: 15, max: 24, D: 8, I: 8, S: 8, C: 8 },
      { min: 12, max: 14, D: 7, I: 7, S: 7, C: 7 },
      { min: 9,  max: 11, D: 6, I: 6, S: 6, C: 6 },
      { min: 7,  max: 8,  D: 5, I: 5, S: 5, C: 5 },
      { min: 5,  max: 6,  D: 4, I: 4, S: 4, C: 4 },
      { min: 4,  max: 4,  D: 3, I: 3, S: 3, C: 3 },
      { min: 3,  max: 3,  D: 1.0, I: 2.0, S: 2.0, C: 2.0 },
      { min: 2,  max: 2,  D: 0.5, I: 1.0, S: 1.5, C: 1.5 },
      { min: 1,  max: 1,  D: 0.0, I: 0.5, S: 1.0, C: 1.0 },
      { min: 0,  max: 0,  D: -0.5, I: 0.0, S: 0.5, C: 0.5 },
      { min: -1, max: -1, D: -1.0, I: -0.5, S: 0.0, C: 1.0 },
      { min: -2, max: -2, D: -1.5, I: -1.0, S: -0.5, C: 0.0 },
      { min: -3, max: -3, D: -2.0, I: -1.8, S: -1.0, C: -0.5 },
      { min: -4, max: -4, D: -3.0, I: -2.5, S: -2.0, C: -1.5 },
      { min: -5, max: -5, D: -4.0, I: -3.63, S: -3.0, C: -2.5 },
      { min: -7, max: -6, D: -5.0, I: -4.5, S: -4.0, C: -3.5 },
      { min: -9, max: -8, D: -6.0, I: -5.5, S: -5.0, C: -4.5 },
      { min: -12, max: -10, D: -7.0, I: -6.5, S: -6.0, C: -5.5 },
      { min: -24, max: -13, D: -8.0, I: -8.0, S: -8.0, C: -8.0 }
    ];
    const row = table.find(r => diffVal >= r.min && diffVal <= r.max);
    return row ? row[dim] : 0;
  },
  score(answersObj) {
    const most = { D: 0, I: 0, S: 0, C: 0 };
    const least = { D: 0, I: 0, S: 0, C: 0 };

    this.questions.forEach((q, idx) => {
      const a = answersObj[idx];
      if (a && a.most) most[a.most]++;
      if (a && a.least) least[a.least]++;
    });

    const diff = {
      D: most.D - least.D,
      I: most.I - least.I,
      S: most.S - least.S,
      C: most.C - least.C
    };

    const g1 = {
      D: Math.max(-8, Math.min(8, Number(((most.D - 6) * 1.1).toFixed(1)))),
      I: Math.max(-8, Math.min(8, Number(((most.I - 6) * 1.1).toFixed(1)))),
      S: Math.max(-8, Math.min(8, Number(((most.S - 6) * 1.1).toFixed(1)))),
      C: Math.max(-8, Math.min(8, Number(((most.C - 6) * 1.1).toFixed(1))))
    };

    const g2 = {
      D: Math.max(-8, Math.min(8, Number(((6 - least.D) * 1.1).toFixed(1)))),
      I: Math.max(-8, Math.min(8, Number(((6 - least.I) * 1.1).toFixed(1)))),
      S: Math.max(-8, Math.min(8, Number(((6 - least.S) * 1.1).toFixed(1)))),
      C: Math.max(-8, Math.min(8, Number(((6 - least.C) * 1.1).toFixed(1))))
    };

    const g3 = {
      D: this.mapDiffToScale("D", diff.D),
      I: this.mapDiffToScale("I", diff.I),
      S: this.mapDiffToScale("S", diff.S),
      C: this.mapDiffToScale("C", diff.C)
    };

    const sortedDims = Object.keys(g3).sort((a, b) => g3[b] - g3[a]);
    const primaryType = `${sortedDims[0]} / ${sortedDims[1]}`;

    return { most, least, diff, g1, g2, g3, primaryType };
  }
};
