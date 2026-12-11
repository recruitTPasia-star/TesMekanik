const MODUL_C4 = {
  id: "C4",
  name: "Petunjuk Tes Pemahaman Mekanik (C4)",
  shortName: "Tes C4 (Mekanik)",
  subtitle: "68 Soal Gambar Teknik & Fisika Dasar",
  durationSec: 30 * 60, // 30 Menit
  type: "image-abc",
  instructionImage: "c4_instruksi.png",
  instructionHTML: `
    <p>Tes ini terdiri atas beberapa gambar teknik/mekanika beserta pertanyaan yang berhubungan dengan gambar tersebut.</p>

    <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:8px; padding:12px 14px; margin:12px 0; font-size:0.9rem;">
      <p style="margin-top:0;"><strong>Contoh X:</strong><br>
      Pada gambar terlihat dua orang membawa bagian mesin menggunakan selembar papan. Pertanyaannya: <em>"Siapakah yang merasa lebih berat? Kalau sama pilihlah C."</em><br>
      Jawaban yang benar adalah <strong>B</strong>, karena posisi beban lebih dekat ke B. Pada layar tes, klik tombol <strong>B</strong>.</p>

      <p style="margin-bottom:0;"><strong>Contoh Y:</strong><br>
      Pertanyaannya: <em>"Manakah yang lebih berat? Kalau sama katakan C."</em><br>
      Karena gambar menunjukkan timbangan dalam posisi seimbang, berat keduanya sama. Jawaban yang benar adalah <strong>C</strong>.</p>
    </div>

    <ul style="padding-left:18px; margin-bottom:0; font-size:0.9rem;">
      <li>Bacalah setiap pertanyaan dengan teliti dan amati gambarnya dengan baik sebelum memilih jawaban.</li>
      <li>Ingat bahwa pada setiap nomor <strong>selalu terdapat pilihan ketiga (C)</strong>.</li>
      <li>Timer <strong>30 menit</strong> akan langsung berjalan begitu Anda menekan tombol mulai.</li>
    </ul>
  `,

  questions: [
    // ================= SOAL 1 - 10 =================
    { no: 1, q: "Ayunan manakah yang berputar lebih cepat? Kalau sama jawablah C.", image: "c4_1.png", options: ["A", "B", "C"], key: "A" },
    { no: 2, q: "Kalau roda yang diatas berputar seperti yang ditunjukkan oleh anak panah, kemanakah berputar roda yang di bawah? Bila tak tentu, jawablah C.", image: "c4_2.png", options: ["A", "B", "C"], key: "A" },
    { no: 3, q: "Gadis manakah yang merasa lebih ringan dalam mengangkat alat pembersih itu? Kalau sama Jawablah C.", image: "c4_3.png", options: ["A", "B", "C"], key: "B" },
    { no: 4, q: "As manakah yang berputar paling lambat?", image: "c4_4.png", options: ["A", "B", "C"], key: "C" },
    { no: 5, q: "Siapakah yang membutuhkan tenaga lebih banyak untuk mengangkat beban tersebut? Kalau sama jawablah C.", image: "c4_5.png", options: ["A", "B", "C"], key: "B" },
    { no: 6, q: "Kearah mana tempat tidur ini baru saja dipindahkan? Kalau tak tentu, jawablah C.", image: "c4_6.png", options: ["A", "B", "C"], key: "B" },
    { no: 7, q: "Rantai manakah yang harus digerakkan lebih pelan agar traktor itu bergerak menuju kearah yang ditunjukkan? Kalau sama aja jawablah C.", image: "c4_7.png", options: ["A", "B", "C"], key: "A" },
    { no: 8, q: "Ke arah manakah baling-baling itu berputar? Kalau tak tentu jawablah C.", image: "c4_8.png", options: ["A", "B", "C"], key: "B" },
    { no: 9, q: "Siapakah yang membutuhkan tenaga lebih banyak untuk menarik beban tersebut? Kalau sama jawablah C.", image: "c4_9.png", options: ["A", "B", "C"], key: "B" },
    { no: 10, q: "Kuda manakah yang harus berlari lebih kencang supaya keadaannya sama pada suatu tikungan? Bila sama jawablah C.", image: "c4_10.png", options: ["A", "B", "C"], key: "A" },

    // ================= SOAL 11 - 20 =================
    { no: 11, q: "Rak manakah yang lebih kuat? Kalau sama jawablah C.", image: "c4_11.png", options: ["A", "B", "C"], key: "B" },
    { no: 12, q: "Siapakah yang membutuhkan tenaga lebih banyak untuk membawa martil itu? Kalau sama jawablah C.", image: "c4_12.png", options: ["A", "B", "C"], key: "A" },
    { no: 13, q: "Roda manakah yang berputar lebih cepat? Kalau sama jawablah C.", image: "c4_13.png", options: ["A", "B", "C"], key: "A" },
    { no: 14, q: "Siapakah yang dapat mengangkat beban tersebut lebih mudah? Kalau sama jawablah C.", image: "c4_14.png", options: ["A", "B", "C"], key: "B" },
    { no: 15, q: "Kipas angin manakah yang membutuhkan tenaga penggerak lebih besar? Kalau sama jawablah C.", image: "c4_15.png", options: ["A", "B", "C"], key: "B" },
    { no: 16, q: "Ke arah manakah roda X akan berputar? Bila tak tentu, jawablah C.", image: "c4_16.png", options: ["A", "B", "C"], key: "B" },
    { no: 17, q: "Truk manakah yang lebih mudah berbelok? Kalau sama jawablah C.", image: "c4_17.png", options: ["A", "B", "C"], key: "A" },
    { no: 18, q: "As manakah yang berputar lebih cepat? Kalau sama jawablah C.", image: "c4_18.png", options: ["A", "B", "C"], key: "B" },
    { no: 19, q: "Kalau roda bergigi yang paling kiri berputar seperti yang ditunjukkan oleh anak panah, ke arah mana putaran roda bergigi yang paling kanan? Kalau sama jawablah C.", image: "c4_19.png", options: ["A", "B", "C"], key: "A" },
    { no: 20, q: "Rantai manakah yang menahan papan petunjuk? Kalau sama saja, jawablah C.", image: "c4_20.png", options: ["A", "B", "C"], key: "B" },

    // ================= SOAL 21 - 30 =================
    { no: 21, q: "Kotak manakah yang lebih berat? Kalau sama jawablah C.", image: "c4_21.png", options: ["A", "B", "C"], key: "B" },
    { no: 22, q: "Kuda manakah akan meloncat lebih apabila ditarik? Bila sama jawablah C.", image: "c4_22.png", options: ["A", "B", "C"], key: "B" },
    { no: 23, q: "Papan manakah yang dapat menahan beban lebih berat? Kalau sama jawablah C.", image: "c4_23.png", options: ["A", "B", "C"], key: "B" },
    { no: 24, q: "Gambar mana yang menunjukkan jatuhnya bom yang sesungguhnya? Kalau sama saja, jawablah C.", image: "c4_24.png", options: ["A", "B", "C"], key: "B" },
    { no: 25, q: "Botol manakah yang baru saja diambil dari lemari es? Bila kedua-duanya tidak, jawablah C.", image: "c4_25.png", options: ["A", "B", "C"], key: "B" },
    { no: 26, q: "Bagaimanakah kedudukan kepingan kayu tersebut? Bila sembarang, jawablah C.", image: "c4_26.png", options: ["A", "B", "C"], key: "A" },
    { no: 27, q: "Manakah yang paling ringan kalau dibuat dari bahan yang sama?", image: "c4_27.png", options: ["A", "B", "C"], key: "A" },
    { no: 28, q: "Kalau gigi penggerak berputar seperti yang ditunjukkan, ke arah manakah berputar roda yang paling kiri? Kalau sembarang, jawablah C.", image: "c4_28.png", options: ["A", "B", "C"], key: "A" },
    { no: 29, q: "Zat cair manakah yang memiliki berat jenis lebih besar? Kalau sama, jawablah C.", image: "c4_29.png", options: ["A", "B", "C"], key: "B" },
    { no: 30, q: "Setelah bola 'X' tertumbuk pada bola hitam, ke arah manakah bola 'X' tersebut meluncur?", image: "c4_30.png", options: ["A", "B", "C"], key: "C" },

    // ================= SOAL 31 - 40 =================
    { no: 31, q: "Rantai manakah yang dibutuhkan untuk menahan kotak surat itu?", image: "c4_31.png", options: ["A", "B", "C"], key: "A" },
    { no: 32, q: "Manakah yang lebih banyak dapat menampung kendaraan? Bila sama saja, jawablah C.", image: "c4_32.png", options: ["A", "B", "C"], key: "A" },
    { no: 33, q: "Roda manakah berputar paling cepat?", image: "c4_33.png", options: ["A", "B", "C"], key: "C" },
    { no: 34, q: "Siapakah yang dapat mengangkat beban lebih mudah? Bila sama jawabannya C.", image: "c4_34.png", options: ["A", "B", "C"], key: "B" },
    { no: 35, q: "Kalau roda bergigi yang vertikal berputar seperti yang ditunjukkan, ke arah manakah berputar roda bergigi yang horizontal? Kalau sembarang jawablah C.", image: "c4_35.png", options: ["A", "B", "C"], key: "A" },
    { no: 36, q: "Rel manakah yang letaknya lebih tinggi? Kalau sama, jawablah C.", image: "c4_36.png", options: ["A", "B", "C"], key: "B" },
    { no: 37, q: "Mobil manakah lebih kecil kemungkinan meluncur ke bawah? Kalau sama, jawablah C.", image: "c4_37.png", options: ["A", "B", "C"], key: "A" },
    { no: 38, q: "Roda kecil di atas roda 'X' akan berputar:", image: "c4_38.png", options: ["A. Teratur ke kanan", "B. Teratur ke kiri", "C. Ke kiri dengan terhenti-henti"], key: "C" },
    { no: 39, q: "Roda manakah berputar paling banyak dalam satu menit?", image: "c4_39.png", options: ["A", "B", "C"], key: "C" },
    { no: 40, q: "Rantai manakah harus berputar lebih cepat supaya traktor ini berbelok seperti yang ditunjukkan? Bila tidak ada, jawablah C.", image: "c4_40.png", options: ["A", "B", "C"], key: "B" },

    // ================= SOAL 41 - 50 =================
    { no: 41, q: "Roda manakah akan berputar seperti roda 'X'? Bila ke dua-duanya, jawablah C.", image: "c4_41.png", options: ["A", "B", "C"], key: "C" },
    { no: 42, q: "Manakah lebih berat kalau dibuat dari bahan yang sama? Kalau sama jawablah C.", image: "c4_42.png", options: ["A", "B", "C"], key: "B" },
    { no: 43, q: "Kalau rem ditekan bagian roda manakah yang lebih panas? Kalau sama jawablah C.", image: "c4_43.png", options: ["A", "B", "C"], key: "B" },
    { no: 44, q: "Sebelah manakah kemungkinan mobil akan tergelincir kalau berjalan laju? Kalau sama saja, jawablah C.", image: "c4_44.png", options: ["A", "B", "C"], key: "B" },
    { no: 45, q: "Dam manakah lebih kuat? Kalau sama, jawablah C.", image: "c4_45.png", options: ["A", "B", "C"], key: "B" },
    { no: 46, q: "Dalam tempat yang mana es cream dapat tahan lebih lama? Kalau sama saja jawablah C.", image: "c4_46.png", options: ["A", "B", "C"], key: "A" },
    { no: 47, q: "Gambar manakah yang betul? Kalau kedua-duanya, jawablah C.", image: "c4_47.png", options: ["A", "B", "C"], key: "B" },
    { no: 48, q: "Roda manakah yang berputar searah dengan roda penggerak? Kalau tak ada jawablah C.", image: "c4_48.png", options: ["A", "B", "C"], key: "C" },
    { no: 49, q: "Kalau kerekan berputar seperti yang ditunjukkan oleh anak panah, beban yang digantungkan akan:", image: "c4_49.png", options: ["A. Menurun", "B. Tetap (tidak naik dan tidak turun)", "C. Menarik"], key: "C" },
    { no: 50, q: "Kalau air dialirkan, ke arah manakah kincir itu akan berputar? Kalau sembarang jawablah C.", image: "c4_50.png", options: ["A", "B", "C"], key: "B" },

    // ================= SOAL 51 - 60 =================
    { no: 51, q: "Bagaimanakah kedudukan roda kayu ini yang benar? Kalau tidak benar kedua-duanya, jawablah C.", image: "c4_51.png", options: ["A", "B", "C"], key: "A" },
    { no: 52, q: "Rantai manakah yang menahan beban lebih ringan? Kalau sama jawablah C.", image: "c4_52.png", options: ["A", "B", "C"], key: "A" },
    { no: 53, q: "Dalam keadaan yang ditunjukkan oleh gambar, pir manakah yang menahan pegangan? Kalau kedua-duanya, jawablah C.", image: "c4_53.png", options: ["A", "B", "C"], key: "A" },
    { no: 54, q: "Cantolan manakah yang menahan beban lebih banyak? Kalau sama jawablah C.", image: "c4_54.png", options: ["A", "B", "C"], key: "A" },
    { no: 55, q: "Roda manakah yang berputar lebih lambat? Kalau sama, jawablah C.", image: "c4_55.png", options: ["A", "B", "C"], key: "C" },
    { no: 56, q: "Di titik manakah bola melayang lebih cepat? Kalau sama jawablah C.", image: "c4_56.png", options: ["A", "B", "C"], key: "A" },
    { no: 57, q: "Kalau roda kecil diputar seperti yang ditunjukkan, kemanakah berputar roda yang besar:", image: "c4_57.png", options: ["A. Ke arah A", "B. Ke arah B", "C. Maju-mundur"], key: "C" },
    { no: 58, q: "Traktor manakah yang akan bergerak lebih jauh untuk menarik kapal sampai ke tepi? Kalau sama, jawablah C.", image: "c4_58.png", options: ["A", "B", "C"], key: "C" },
    { no: 59, q: "Pintu manakah yang lebih kuat? Kalau sama jawablah C.", image: "c4_59.png", options: ["A", "B", "C"], key: "B" },
    { no: 60, q: "Kerekan manakah harus diputar lebih cepat untuk mengangkat beban? Kalau sama jawablah C.", image: "c4_60.png", options: ["A", "B", "C"], key: "A" },

    // ================= SOAL 61 - 68 =================
    { no: 61, q: "Roda manakah yang lebih safe apabila berputar dengan kecepatan yang tinggi? Kalau sama saja jawablah C.", image: "c4_61.png", options: ["A", "B", "C"], key: "A" },
    { no: 62, q: "Ke arah manakah roda penggerak diputar untuk menggerakkan roda 'X'? Kalau sembarang jawablah C.", image: "c4_62.png", options: ["A", "B", "C"], key: "A" },
    { no: 63, q: "Bola manakah yang terkena bola 'X'?", image: "c4_63.png", options: ["A", "B", "C"], key: "B" },
    { no: 64, q: "Gelas manakah yang lebih besar kemungkinannya untuk pecah? Kalau sama saja, jawablah C.", image: "c4_64.png", options: ["A", "B", "C"], key: "B" },
    { no: 65, q: "Titik manakah yang bergerak lebih cepat kalau roda itu berputar? Kalau sama, jawablah C.", image: "c4_65.png", options: ["A", "B", "C"], key: "B" },
    { no: 66, q: "Kawat manakah yang paling baik untuk menahan tiang?", image: "c4_66.png", options: ["A", "B", "C"], key: "C" },
    { no: 67, q: "Dingklik manakah yang lebih stabil pada tanah yang tidak datar?", image: "c4_67.png", options: ["A", "B", "C"], key: "A" },
    { no: 68, q: "Kalau 'X' bergerak sejauh satu meter ke arah panah yang ditunjukkan, pusat roda 'Y' akan bergerak:", image: "c4_68.png", options: ["A. Lebih dari satu meter", "B. Kurang dari satu meter", "C. Dua meter"], key: "B" }
  ],

  norma: [
    { min: 55, max: 68, p: 99, code: "BS", label: "BS (Baik Sekali)" },
    { min: 51, max: 54, p: 95, code: "BS", label: "BS (Baik Sekali)" },
    { min: 50, max: 50, p: 90, code: "B",  label: "B (Baik)" },
    { min: 48, max: 49, p: 85, code: "B",  label: "B (Baik)" },
    { min: 47, max: 47, p: 80, code: "B",  label: "B (Baik)" },
    { min: 46, max: 46, p: 75, code: "S+", label: "S+ (Sedang Atas)" },
    { min: 44, max: 45, p: 70, code: "S+", label: "S+ (Sedang Atas)" },
    { min: 43, max: 43, p: 65, code: "S+", label: "S+ (Sedang Atas)" },
    { min: 41, max: 42, p: 60, code: "S",  label: "S (Sedang)" },
    { min: 40, max: 40, p: 55, code: "S",  label: "S (Sedang)" },
    { min: 39, max: 39, p: 50, code: "S",  label: "S (Sedang)" },
    { min: 38, max: 38, p: 45, code: "S",  label: "S (Sedang)" },
    { min: 37, max: 37, p: 40, code: "S",  label: "S (Sedang)" },
    { min: 36, max: 36, p: 35, code: "S-", label: "S- (Sedang Bawah)" },
    { min: 35, max: 35, p: 30, code: "S-", label: "S- (Sedang Bawah)" },
    { min: 34, max: 34, p: 25, code: "S-", label: "S- (Sedang Bawah)" },
    { min: 33, max: 33, p: 20, code: "K",  label: "K (Kurang)" },
    { min: 29, max: 32, p: 15, code: "K",  label: "K (Kurang)" },
    { min: 26, max: 28, p: 10, code: "K",  label: "K (Kurang)" },
    { min: 24, max: 25, p: 5,  code: "KS", label: "KS (Kurang Sekali)" },
    { min: 0,  max: 23, p: 1,  code: "KS", label: "KS (Kurang Sekali)" }
  ],

  getQuestions() {
    return this.questions;
  },

  score(answersObj) {
    let rawScore = 0;
    const total = this.questions.length;

    this.questions.forEach((item, idx) => {
      const rawAns = answersObj[idx] ? String(answersObj[idx]).trim().toUpperCase() : "";
      // Ambil huruf pertama agar opsi teks seperti "C. KE KIRI..." tetap cocok dengan key "C"
      const letter = rawAns.charAt(0);
      if (letter === item.key.toUpperCase()) {
        rawScore++;
      }
    });

    const percentage = Math.round((rawScore / total) * 100);
    const n = this.norma.find(r => rawScore >= r.min && rawScore <= r.max) || {
      p: 1,
      code: "KS",
      label: "KS (Kurang Sekali)"
    };

    return {
      rawScore: rawScore,
      totalQuestions: total,
      percentage: percentage + "%",
      persentil: n.p,
      code: n.code,
      label: n.label
    };
  }
};
