// Database Niat Shalat untuk Modal
const prayerGuideData = {
  fajr: {
    name: "Shalat Subuh",
    rakaat: "2 Rakaat",
    niat: {
      arabic:
        "أُصَلِّى فَرْضَ الصُّبْحِ رَكْعَتَيْنِ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى",
      latin:
        "Ushallii fardhash-shubhi rak'ataini mustaqbilal qiblati adaa'an lillaahi ta'aalaa.",
      meaning:
        "Aku niat melakukan shalat fardu Subuh dua rakaat, menghadap kiblat, saat ini, karena Allah ta'ala.",
    },
  },
  dhuhr: {
    name: "Shalat Dzuhur",
    rakaat: "4 Rakaat",
    niat: {
      arabic:
        "أُصَلِّى فَرْضَ الظُّهْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى",
      latin:
        "Ushallii fardhadh-dhuhri arba'a raka'aatin mustaqbilal qiblati adaa'an lillaahi ta'aalaa.",
      meaning:
        "Aku niat melakukan shalat fardu Dzuhur empat rakaat, menghadap kiblat, saat ini, karena Allah ta'ala.",
    },
  },
  asr: {
    name: "Shalat Ashar",
    rakaat: "4 Rakaat",
    niat: {
      arabic:
        "أُصَلِّى فَرْضَ الْعَصْرِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى",
      latin:
        "Ushallii fardhal 'ashri arba'a raka'aatin mustaqbilal qiblati adaa'an lillaahi ta'aalaa.",
      meaning:
        "Aku niat melakukan shalat fardu Ashar empat rakaat, menghadap kiblat, saat ini, karena Allah ta'ala.",
    },
  },
  maghrib: {
    name: "Shalat Maghrib",
    rakaat: "3 Rakaat",
    niat: {
      arabic:
        "أُصَلِّى فَرْضَ الْمَغْرِبِ ثَلاَثَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى",
      latin:
        "Ushallii fardhal maghribi tsalaatsa raka'aatin mustaqbilal qiblati adaa'an lillaahi ta'aalaa.",
      meaning:
        "Aku niat melakukan shalat fardu Maghrib tiga rakaat, menghadap kiblat, saat ini, karena Allah ta'ala.",
    },
  },
  isha: {
    name: "Shalat Isya",
    rakaat: "4 Rakaat",
    niat: {
      arabic:
        "أُصَلِّى فَرْضَ الْعِشَاءِ أَرْبَعَ رَكَعَاتٍ مُسْتَقْبِلَ الْقِبْلَةِ أَدَاءً لِلَّهِ تَعَالَى",
      latin:
        "Ushallii fardhal 'isyaa'i arba'a raka'aatin mustaqbilal qiblati adaa'an lillaahi ta'aalaa.",
      meaning:
        "Aku niat melakukan shalat fardu Isya empat rakaat, menghadap kiblat, saat ini, karena Allah ta'ala.",
    },
  },
};

// Bacaan LENGKAP Shalat (Dari Takbir hingga Salam)
const bacaanLengkapHTML = `
    <h3 class="prayer-section-title"><i data-lucide="book-open"></i> Panduan Bacaan Shalat</h3>
    
    <div style="margin-bottom: 25px;">
        <h4 style="color: var(--gold);">1. Takbiratul Ihram</h4>
        <p class="prayer-arabic">اللَّهُ أَكْبَرُ</p>
        <p class="prayer-latin">Allahu Akbar</p>
        <p class="prayer-meaning">"Allah Maha Besar"</p>
    </div>

    <div style="margin-bottom: 25px;">
        <h4 style="color: var(--gold);">2. Doa Iftitah</h4>
        <p class="prayer-arabic">اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا</p>
        <p class="prayer-latin">Allahu akbar kabiira wal hamdulillahi katsiira, wa subhaanallahi bukratan wa aṣhīlaa...</p>
        <p class="prayer-meaning">"Allah Maha Besar dengan sebesar-besarnya, segala puji bagi Allah dengan pujian yang banyak..."</p>
    </div>

    <div style="margin-bottom: 25px;">
        <h4 style="color: var(--gold);">3. Surah Al-Fatihah (Wajib)</h4>
        <p class="prayer-arabic">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ. الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ...</p>
        <p class="prayer-latin">Bismillahir rahmaanir rahiim. Alhamdulillahi rabbil 'aalamiin...</p>
        <p class="prayer-meaning">"Dengan menyebut nama Allah Yang Maha Pengasih lagi Maha Penyayang. Segala puji bagi Allah, Tuhan semesta alam..."</p>
    </div>
    
    <div style="margin-bottom: 25px;">
        <h4 style="color: var(--gold);">4. Doa Ruku' (Dibaca 3x)</h4>
        <p class="prayer-arabic">سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ</p>
        <p class="prayer-latin">Subhaana rabbiyal 'azhiimi wabihamdih.</p>
        <p class="prayer-meaning">"Maha Suci Tuhanku Yang Maha Agung dan dengan memuji-Nya."</p>
    </div>
    
    <div style="margin-bottom: 25px;">
        <h4 style="color: var(--gold);">5. Doa I'tidal</h4>
        <p class="prayer-arabic">سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ. رَبَّنَا وَلَكَ الْحَمْدُ</p>
        <p class="prayer-latin">Sami'allahu liman hamidah. Rabbanaa walakal hamd.</p>
        <p class="prayer-meaning">"Allah maha mendengar orang yang memuji-Nya. Ya Tuhan kami, bagi-Mu lah segala puji."</p>
    </div>
    
    <div style="margin-bottom: 25px;">
        <h4 style="color: var(--gold);">6. Doa Sujud (Dibaca 3x)</h4>
        <p class="prayer-arabic">سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ</p>
        <p class="prayer-latin">Subhaana rabbiyal a'laa wabihamdih.</p>
        <p class="prayer-meaning">"Maha Suci Tuhanku Yang Maha Tinggi dan dengan memuji-Nya."</p>
    </div>
    
    <div style="margin-bottom: 25px;">
        <h4 style="color: var(--gold);">7. Duduk Di Antara Dua Sujud</h4>
        <p class="prayer-arabic">رَبِّ اغْفِرْ لِي وَارْحَمْنِي وَاجْبُرْنِي وَارْفَعْنِي وَارْزُقْنِي وَاهْدِنِي وَعَافِنِي وَاعْفُ عَنِّي</p>
        <p class="prayer-latin">Robbighfirlii warhamnii wajburnii warfa'nii warzuqnii wahdinii wa'aafinii wa'fu 'annii.</p>
        <p class="prayer-meaning">"Ya Tuhanku, ampunilah aku, rahmatilah aku, cukupkanlah aku, angkatlah derajatku, berilah rezeki kepadaku, tunjukilah aku, sehatkanlah aku, dan maafkanlah aku."</p>
    </div>

    <div style="margin-bottom: 25px;">
        <h4 style="color: var(--gold);">8. Tasyahud (Tahiyat) Awal</h4>
        <p class="prayer-arabic">التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ...</p>
        <p class="prayer-latin">At-tahiyyaatul mubaarakaatush shalawaatuth thayyibaatu lillaah. As-salaamu 'alaika ayyuhan nabiyyu wa rahmatullaahi wa barakaatuh...</p>
        <p class="prayer-meaning">"Segala kehormatan, keberkahan, rahmat, dan kebaikan adalah milik Allah. Semoga keselamatan, rahmat Allah, dan berkah-Nya tetap tercurah atasmu, wahai Nabi..."</p>
    </div>

    <div style="margin-bottom: 25px;">
        <h4 style="color: var(--gold);">9. Tasyahud (Tahiyat) Akhir & Shalawat</h4>
        <p class="prayer-arabic">اللَّهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِ سَيِّدِنَا مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى سَيِّدِنَا إِبْرَاهِيمَ...</p>
        <p class="prayer-latin">Allahumma shalli 'alaa sayyidinaa muhammad, wa 'alaa aali sayyidinaa muhammad. Kamaa shallaita 'alaa sayyidinaa Ibraahiim...</p>
        <p class="prayer-meaning">"Ya Allah, limpahkanlah rahmat kepada penghulu kami Nabi Muhammad dan kepada keluarganya, sebagaimana Engkau melimpahkan rahmat kepada Nabi Ibrahim..."</p>
    </div>

    <div style="margin-bottom: 25px;">
        <h4 style="color: var(--gold);">10. Salam (Menoleh ke Kanan & Kiri)</h4>
        <p class="prayer-arabic">السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ</p>
        <p class="prayer-latin">Assalaamu 'alaikum wa rahmatullah.</p>
        <p class="prayer-meaning">"Semoga keselamatan dan rahmat Allah tercurah kepada kalian."</p>
    </div>
`;

// Fungsi untuk membuka Modal Panduan Shalat
window.openPrayerGuide = function (prayerKey) {
  const data = prayerGuideData[prayerKey];
  if (!data) return;

  document.getElementById("modal-prayer-name").innerText = "Niat " + data.name;
  document.getElementById("modal-prayer-rakaat").innerText = data.rakaat;

  const contentBox = document.getElementById("prayer-content");

  // Rangkai HTML Niat + Bacaan Lengkap
  contentBox.innerHTML = `
        <h3 class="prayer-section-title"><i data-lucide="heart"></i> Lafal Niat</h3>
        <p class="prayer-arabic">${data.niat.arabic}</p>
        <p class="prayer-latin">${data.niat.latin}</p>
        <p class="prayer-meaning">Artinya: "${data.niat.meaning}"</p>
        <br>
        ${bacaanLengkapHTML}
    `;

  document.getElementById("prayer-modal").style.display = "block";
  document.body.style.overflow = "hidden"; // Kunci scroll
  lucide.createIcons();
};

document.addEventListener("DOMContentLoaded", () => {
  /* =========================================
       1. SISTEM MODAL TUTUP (PRAYER GUIDE)
       ========================================= */
  const closePrayerBtn = document.getElementById("close-prayer-btn");
  if (closePrayerBtn) {
    closePrayerBtn.addEventListener("click", () => {
      document.getElementById("prayer-modal").style.display = "none";
      document.body.style.overflow = "auto";
    });
  }

  /* =========================================
       2. SISTEM JADWAL SHALAT REAL-TIME
       ========================================= */
  const hEl = document.getElementById("timer-hours");

  if (hEl) {
    let prayerTimes = {};
    const prayerNames = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];

    async function initPrayerSystem() {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => fetchTimes(pos.coords.latitude, pos.coords.longitude),
          () => fetchTimes(-6.2088, 106.8456),
        );
      } else {
        fetchTimes(-6.2088, 106.8456);
      }
    }

    async function fetchTimes(lat, lon) {
      try {
        const response = await fetch(
          `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=2`,
        );
        const data = await response.json();
        prayerTimes = data.data.timings;

        document.getElementById("current-date").innerText =
          data.data.date.readable;

        const locBadge = document.getElementById("location-display");
        if (locBadge)
          locBadge.innerHTML = `<i data-lucide="map-pin"></i> Lokasi Anda: ${lat.toFixed(2)}, ${lon.toFixed(2)}`;

        prayerNames.forEach((name) => {
          const el = document.getElementById(`time-${name.toLowerCase()}`);
          if (el) el.innerText = prayerTimes[name];
        });

        lucide.createIcons();
        startRealTimeLoop();
      } catch (e) {
        console.error("Gagal memuat jadwal", e);
      }
    }

    function startRealTimeLoop() {
      setInterval(() => {
        const now = new Date();

        prayerNames.forEach((name) => {
          if (!prayerTimes[name]) return;

          const [hStr, mStr] = prayerTimes[name].split(":");
          let target = new Date();
          target.setHours(parseInt(hStr), parseInt(mStr), 0);

          if (target < now) target.setDate(target.getDate() + 1);

          const diff = target - now;
          const h = Math.floor(diff / 3600000);
          const m = Math.floor((diff % 3600000) / 60000);
          const s = Math.floor((diff % 60000) / 1000);

          const countdownText = `${h}j ${m}m ${s}d`;
          const waitEl = document.getElementById(`wait-${name.toLowerCase()}`);
          if (waitEl) waitEl.innerText = `Mundur: ${countdownText}`;

          if (name === "Maghrib") {
            const hoursEl = document.getElementById("timer-hours");
            const minsEl = document.getElementById("timer-minutes");
            const secsEl = document.getElementById("timer-seconds");

            if (hoursEl && minsEl && secsEl) {
              hoursEl.innerText = h.toString().padStart(2, "0");
              minsEl.innerText = m.toString().padStart(2, "0");
              secsEl.innerText = s.toString().padStart(2, "0");
            }

            const progressBar = document.querySelector(".progress-fill");
            if (progressBar) {
              const progress = Math.max(
                0,
                Math.min(100, (1 - diff / (14 * 3600000)) * 100),
              );
              progressBar.style.width = `${progress}%`;
            }
          }
        });
      }, 1000);
    }

    initPrayerSystem();
  }

  /* =========================================
       3. SISTEM AL-QUR'AN DIGITAL (30 JUZ)
       ========================================= */
  const surahListContainer = document.getElementById("surah-list");

  if (surahListContainer) {
    const loadingIndicator = document.getElementById("quran-loading");
    const quranModal = document.getElementById("quran-modal");
    const closeModalBtn = document.getElementById("close-modal-btn");
    const modalSurahName = document.getElementById("modal-surah-name");
    const modalSurahInfo = document.getElementById("modal-surah-info");
    const ayahListContainer = document.getElementById("ayah-list");
    const modalLoading = document.getElementById("modal-loading");

    async function fetchSurahList() {
      try {
        const response = await fetch("https://equran.id/api/v2/surat");
        const data = await response.json();
        const surahs = data.data;

        loadingIndicator.style.display = "none";
        surahListContainer.innerHTML = "";

        surahs.forEach((surah) => {
          const card = document.createElement("div");
          card.className = "surah-card";
          card.innerHTML = `
                        <div style="display: flex; align-items: center;">
                            <div class="surah-number">${surah.nomor}</div>
                            <div class="surah-info">
                                <div class="surah-name-latin">${surah.namaLatin}</div>
                                <div class="surah-translate">${surah.arti} • ${surah.jumlahAyat} Ayat</div>
                            </div>
                        </div>
                        <div class="surah-name-arabic">${surah.nama}</div>
                    `;
          card.addEventListener("click", () =>
            openSurah(
              surah.nomor,
              surah.namaLatin,
              surah.tempatTurun,
              surah.jumlahAyat,
            ),
          );
          surahListContainer.appendChild(card);
        });
      } catch (error) {
        loadingIndicator.innerHTML = "Gagal memuat daftar Surah.";
        console.error(error);
      }
    }

    async function openSurah(nomor, namaLatin, tempatTurun, jumlahAyat) {
      quranModal.style.display = "block";
      document.body.style.overflow = "hidden";

      modalSurahName.innerText = `Surah ${namaLatin}`;
      modalSurahInfo.innerText = `${tempatTurun} • ${jumlahAyat} Ayat`;
      ayahListContainer.innerHTML = "";
      modalLoading.style.display = "block";

      try {
        const response = await fetch(`https://equran.id/api/v2/surat/${nomor}`);
        const data = await response.json();
        const ayahs = data.data.ayat;

        modalLoading.style.display = "none";

        if (nomor !== 1 && nomor !== 9) {
          ayahListContainer.innerHTML += `
                        <div style="text-align:center; margin-bottom: 30px;">
                            <span style="font-family:'Amiri', serif; font-size:2rem; color:var(--gold);">بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</span>
                        </div>
                    `;
        }

        ayahs.forEach((ayah) => {
          const ayahElement = document.createElement("div");
          ayahElement.className = "ayah-card";
          ayahElement.innerHTML = `
                        <div class="ayah-header">
                            <span class="ayah-number-badge">Ayat ${ayah.nomorAyat}</span>
                        </div>
                        <div class="ayah-arabic">${ayah.teksArab}</div>
                        <div class="ayah-latin">${ayah.teksLatin}</div>
                        <div class="ayah-translate">${ayah.teksIndonesia}</div>
                    `;
          ayahListContainer.appendChild(ayahElement);
        });
      } catch (error) {
        modalLoading.innerHTML = "Gagal memuat ayat.";
      }
    }

    closeModalBtn.addEventListener("click", () => {
      quranModal.style.display = "none";
      document.body.style.overflow = "auto";
    });

    fetchSurahList();
  }

  /* =========================================
       4. ANIMASI SCROLL REVEAL (Semua Halaman)
       ========================================= */
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.1 },
  );

  document
    .querySelectorAll(".glass-box, .info-card, .doa-card")
    .forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(20px)";
      el.style.transition = "all 0.6s ease-out";
      observer.observe(el);
    });
});
