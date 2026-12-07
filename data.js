window.TIERS = [
  { key: 'pemula', label: 'Pemula', points: 100, badgeClass: 'tier-pemula', focus: '🔍 Kumpulkan 3 Bukti Agen' },
  { key: 'menengah', label: 'Menengah', points: 150, badgeClass: 'tier-menengah', focus: '🧪 Rakit Pipeline Mini-Lab' },
  { key: 'mahir', label: 'Mahir', points: 200, badgeClass: 'tier-mahir', focus: '🧬 Matriks Lab & DDx' },
  { key: 'master', label: 'Master', points: 250, badgeClass: 'tier-master', focus: '🛡️ Audit Krisis & Biosafety' }
];

window.STAGES = [
  {
    id: 1,
    shortTitle: 'Herpesviridae / IBR',
    title: 'Kasus 1: Wabah "Red Nose" & Abortus Sapi Perah',
    species: 'Sapi Perah & Pejantan',
    summaryDesc: 'BHV-1 (Varicellovirus), subtipe REA, latensi trigeminal, pengenceran semen 10x FBS, IPMA/PCR & DIVA gE.',
    dossier: {
      caseName: 'Berkas #01 — Peternakan Sapi Perah',
      field: [
        'Muncul 3 hari setelah sapi baru masuk tanpa karantina 2 minggu.',
        'Morbiditas mendekati 100%, mortalitas rendah (≤10%).',
        'Kelompok dara pasca Inseminasi Buatan (IB) mengalami abortus & lesi genital.'
      ],
      clinical: [
        'Hidung merah meradang ("red nose"), leleran mukopurulen, hipersalivasi, konjungtivitis.',
        'Susu turun drastis, demam, anoreksia, dan depresi.',
        'Vulvovaginitis pustular (IPV) pada betina & balanopostitis (IPB) pada pejantan.'
      ],
      lab: [
        'Swab nasal/genital dikirim dingin 4°C; sampel semen diproses khusus.',
        'Kultur sel MDBK (1–3 hari): CPE gerombolan anggur (grape-like cluster) & sel raksasa.',
        'Ditemukan badan inklusi intranuklear; IPMA (+) memberi warna cokelat.'
      ]
    },
    takeaways: [
      'BHV-1 (Varicellovirus, Alphaherpesvirinae): dsDNA beramplop, ikosahedral, replikasi di NUKLEUS.',
      'Latensi di ganglion trigeminal/sakral via gen LR; reaktivasi dipicu stres atau parturisi.',
      'Semen wajib diencerkan 10x dengan FBS (mencegah efek sitotoksik pada kultur sel).',
      'DIVA marker vaccine delesi gen gE: sapi vaksin anti-gE (-), terinfeksi anti-gE (+); pejantan dilarang divaksin.'
    ],
    steps: [
      {
        tier: 'pemula',
        type: 'evidence',
        stepFocus: 'Misi 1 (Pemula): Koleksi 3 Bukti Profil Agen BHV-1',
        instruction: 'Pilih tepat 3 kartu bukti yang cocok dengan agen penyebab kasus "Red Nose" (IBR):',
        neededCount: 3,
        cards: [
          { id: 'e1', label: 'Klasifikasi & Genom', detail: 'BHV-1 (Varicellovirus, Alphaherpesvirinae), dsDNA beramplop', isCorrect: true },
          { id: 'e2', label: 'Lokasi Replikasi', detail: 'Bereplikasi di NUKLEUS sel & membentuk inklusi intranuklear', isCorrect: true },
          { id: 'e3', label: 'Glikoprotein Target', detail: 'gB & gC ikat heparan sulfat; gD inisiasi infeksi; gE terkait IgG', isCorrect: true },
          { id: 'e4', label: 'Morfologi Peluru', detail: 'Virion berbentuk peluru (−ssRNA) yang mati saat frost pertama', isCorrect: false },
          { id: 'e5', label: 'Vektor Caplak Utama', detail: 'Ditularkan secara biologis oleh caplak Haemaphysalis longicornis', isCorrect: false },
          { id: 'e6', label: 'Replikasi Sitoplasma', detail: 'Virus DNA berbentuk bata yang membentuk viral factories di sitoplasma', isCorrect: false }
        ],
        bullets: [
          '<strong>Agen:</strong> Bovine Herpesvirus 1 (BHV-1), genus <em>Varicellovirus</em>, subfamili <em>Alphaherpesvirinae</em> (famili Herpesviridae).',
          '<strong>Sifat Dasar:</strong> Virus dsDNA beramplop ikosahedral dengan 33 protein struktural & 15 nonstruktural; bereplikasi di <strong>nukleus</strong>.',
          '<strong>Jebakan:</strong> Bentuk peluru adalah VSV (Rhabdoviridae), sedangkan dsDNA replikasi di sitoplasma adalah LSDV (Poxviridae).'
        ]
      },
      {
        tier: 'menengah',
        type: 'lab',
        stepFocus: 'Misi 2 (Menengah): Rakit Pipeline Mini-Lab IBR',
        instruction: 'Susun 3 tahap protokol Mini-Lab dari pengambilan sampel semen/swab hingga konfirmasi IPMA & PCR:',
        slots: [
          {
            title: '1. Sampel & Pengenceran',
            options: [
              'Swab nasal/genital + semen diencerkan 10x dengan FBS',
              'Sampel feses dicampur formalin 10% sebelum kultur sel',
              'Darah EDTA saja lalu dibekukan tanpa krioprotektan'
            ],
            correctIndex: 0
          },
          {
            title: '2. Kondisi & Sel Kultur',
            options: [
              'Kirim dingin 4°C (es) → inokulasi ke sel MDBK (CPE 1–3 hari)',
              'Kirim suhu ruang 37°C → inokulasi hanya ke sel IB-RS-2',
              'Rendam NaOH 1 M → cek perubahan spongiformis otak'
            ],
            correctIndex: 0
          },
          {
            title: '3. Uji Konfirmasi Spesifik',
            options: [
              'IPMA (mAb anti-BHV1 + prot. G-HRP → sitoplasma cokelat) & PCR gen gB',
              'Pewarnaan Congo Red untuk melihat plak Maltese-cross',
              'ELISA gp80 untuk membedakan biotipe CP dan NCP'
            ],
            correctIndex: 0
          }
        ],
        labReadout: 'READOUT LAB: Sel MDBK menunjukkan CPE grape-like cluster | IPMA (+) sitoplasma cokelat | PCR gB (94-95°C / 50-65°C / 72°C) = POSITIF BHV-1!',
        bullets: [
          '<strong>Semen 10x FBS:</strong> Semen pejantan bersifat sitotoksik terhadap kultur sel, sehingga wajib diencerkan 10x dengan FBS.',
          '<strong>IPMA:</strong> Sel MDBK + virus + mAb anti-BHV1 + protein G-HRP + substrat → <strong>(+) sitoplasma cokelat</strong>, (-) transparan.',
          '<strong>PCR Primer gB (Fuch et al., 1999):</strong> 20–40 siklus (Denaturasi 94–95°C, Annealing 50–65°C, Ekstensi 72°C).'
        ]
      },
      {
        tier: 'mahir',
        type: 'match',
        stepFocus: 'Misi 3 (Mahir): Matriks Subtipe REA & Patogenesis',
        instruction: 'Pasangkan setiap kode subtipe / mekanisme di kiri dengan profil klinis & biologisnya di kanan:',
        pairs: [
          { id: 'p1', left: 'Subtipe REA 1.1', right: 'Dominan gangguan pernapasan (rhinitis, trakeitis)' },
          { id: 'p2', left: 'Subtipe REA 1.2a', right: 'Gangguan genital (IPV/IPB) dan abortus' },
          { id: 'p3', left: 'Subtipe 3 / BoHV-5', right: 'Gangguan neurologis (ensefalitis); virus terpisah' },
          { id: 'p4', left: 'Gen LR (Latency Related)', right: 'Hambat siklus litik & picu antiapoptosis di ganglion' }
        ],
        bullets: [
          '<strong>Subtipe REA:</strong> 1.1 (respirasi), 1.2a (genital IPV/IPB & abortus), 1.2b (terutama genital & respirasi, jarang abortus).',
          '<strong>BoHV-5:</strong> Dahulu disebut subtipe 1.3; terkait ensefalitis dan kini dipisah dari 3 subtipe klasik BoHV-1.',
          '<strong>Latensi:</strong> DNA virus menetap di ganglion trigeminal/sakral; stres atau partus mereaktivasi virus.'
        ]
      },
      {
        tier: 'master',
        type: 'crisis',
        stepFocus: 'Misi 4 (Master): Audit Protokol DIVA, Vaksin & Karantina',
        instruction: 'Audit 5 keputusan pengendalian wabah IBR berikut: tandai TERAPKAN (benar) atau TOLAK (keliru/berisiko):',
        actions: [
          { id: 'a1', text: 'Karantina sapi impor minimal 2 minggu; hanya boleh masuk jika seronegatif', valid: true },
          { id: 'a2', text: 'Gunakan marker vaccine delesi gen gE (DIVA) agar sapi vaksinasi tidak membentuk anti-gE', valid: true },
          { id: 'a3', text: 'Ulangi ELISA gE bila hasil hari ke-14 negatif karena anti-gE bisa tertunda s.d. 42 hari (sensitivitas ~70%)', valid: true },
          { id: 'a4', text: 'Vaksinasi seluruh pejantan unggul agar bebas menyumbang semen untuk Inseminasi Buatan', valid: false },
          { id: 'a5', text: 'Gunakan vaksin inaktif/live attenuated biasa untuk membedakan sapi vaksin vs terinfeksi via serologi', valid: false }
        ],
        bullets: [
          '<strong>Larangan Vaksin Pejantan:</strong> Sapi jantan tidak boleh divaksin karena dapat menyamarkan infeksi laten dan berisiko menularkan via semen.',
          '<strong>Keterbatasan DIVA gE:</strong> Sensitivitas ELISA gE hanya ~70%, respons imun lemah, dan antibodi gE baru terdeteksi tertunda hingga 42 hari.',
          '<strong>Vaksin Konvensional:</strong> Inaktif & live attenuated biasa TIDAK bisa dibedakan dari infeksi alami pada uji serologi.'
        ]
      }
    ]
  },
  {
    id: 2,
    shortTitle: 'BVDV - Mucosal Disease',
    title: 'Kasus 2: Pedet Ataksia Kongenital & Diare Berdarah Fatal',
    species: 'Sapi Bunting & Pedet',
    summaryDesc: 'Pestivirus (CP vs NCP), infeksi persisten (PI), hipoplasia serebelar, 4 kuadran ELISA Ag/Ab & Mucosal Disease.',
    dossier: {
      caseName: 'Berkas #02 — Peternakan Pembibitan Sapi Potong',
      field: [
        'Beberapa bulan lalu induk mengalami demam & batuk ringan (morbiditas 80–100%, mortalitas rendah).',
        'Gelombang berikutnya: pedet baru lahir lemah dan tidak mampu berdiri tegak.',
        'Satu pedet umur 8 bulan mengalami diare encer berdarah profus dan mati dalam 6 hari.'
      ],
      clinical: [
        'Pedet baru lahir menunjukkan kelainan SSP berupa hipoplasia serebelar & gangguan mata.',
        'Pedet 8 bulan: demam tinggi, anoreksia, ulserasi mukosa mulut, dehidrasi berat.',
        'Infeksi sekunder sering muncul (PI-3, Rotavirus, P. haemolytica) akibat imunosupresi limfosit T.'
      ],
      lab: [
        'Sapi tanpa gejala di kandang menunjukkan ELISA: Antibodi (-) tetapi Antigen (+++).',
        'Dari kasus fatal 8 bulan, kultur sel turbinata sapi mengisolasi 2 biotipe: CP dan NCP.',
        'Virus stabil <10°C (26 hari di tanah, 14 hari di air), namun rusak oleh eter/kloroform/fenol.'
      ]
    },
    takeaways: [
      'BVDV (Pestivirus, Flaviviridae): ssRNA beramplop (40–50 nm), replikasi sitoplasma, reseptor CD46 & heparan sulfat.',
      'Infeksi fetus: <100 hari (mati/mumifikasi/abortus); 100–150 hari (hipoplasia serebelar & kelainan mata/SSP).',
      'Mucosal Disease (MD): sapi PI (terinfeksi biotipe NCP sebelum lahir) lalu superinfeksi biotipe CP (insersi mirip ubiquitin) setelah lahir.',
      'Profil hewan PI: Antibodi (-) dan Antigen (+++). Kunci eradikasi: deteksi & eliminasi seluruh hewan PI!'
    ],
    steps: [
      {
        tier: 'pemula',
        type: 'evidence',
        stepFocus: 'Misi 1 (Pemula): Koleksi 3 Bukti Agen BVDV',
        instruction: 'Pilih 3 kartu bukti yang tepat untuk mengidentifikasi karakteristik virus BVDV:',
        neededCount: 3,
        cards: [
          { id: 'e1', label: 'Taksonomi & Genom', detail: 'ssRNA beramplop (40–50 nm), genus Pestivirus, famili Flaviviridae', isCorrect: true },
          { id: 'e2', label: 'Reseptor & Predileksi', detail: 'Reseptor CD46 & heparan sulfat; berpredileksi di limfosit T (imunosupresi)', isCorrect: true },
          { id: 'e3', label: 'Dua Genotipe 5\' UTR', detail: 'BVDV-1 (Australia) dan BVDV-2 (Eropa); satu famili dengan CSF babi & Border Disease', isCorrect: true },
          { id: 'e4', label: 'Resisten Eter & Kloroform', detail: 'Tidak beramplop dan kebal terhadap pelarut lemak serta iodofor', isCorrect: false },
          { id: 'e5', label: 'Vektor Nyamuk Culex', detail: 'Hanya dapat menular melalui gigitan nyamuk sawah Culex tritaeniorhynchus', isCorrect: false },
          { id: 'e6', label: 'Proteinase K Resisten', detail: 'Tidak memiliki DNA maupun RNA dan berubah menjadi plak amiloid Congo Red', isCorrect: false }
        ],
        bullets: [
          '<strong>Agen:</strong> Bovine Viral Diarrhea Virus (BVDV), <em>Pestivirus</em> (<em>Flaviviridae</em>), bereplikasi di sitoplasma.',
          '<strong>Kerabat Penting:</strong> <em>Classical Swine Fever</em> (babi) dan <em>Border Disease Virus</em> (domba).',
          '<strong>Ketahanan Fisik-Kimia:</strong> Rusak oleh eter, kloroform, iodofor, fenol, klorheksidin; stabil &lt;10°C (26 hari di tanah, 14 hari di air).'
        ]
      },
      {
        tier: 'menengah',
        type: 'lab',
        stepFocus: 'Misi 2 (Menengah): Rakit Pipeline Diagnostik BVDV-MD',
        instruction: 'Pilih sampel, sel/target deteksi, dan metode konfirmasi yang tepat untuk melacak hewan PI & kasus MD:',
        slots: [
          {
            title: '1. Sampel Pilihan',
            options: [
              'Serum, jaringan abortus, atau air susu (tanpa formalin)',
              'Biopsi membran niktitans untuk deteksi PrPsc',
              'Keropeng nodul kulit untuk melihat sit-fast'
            ],
            correctIndex: 0
          },
          {
            title: '2. Target ELISA & Sel IPMA',
            options: [
              'ELISA Ag (coating mAb gp80) & IPMA pada sel turbinata sapi',
              'ELISA DIVA gen gE & kultur pada sel IB-RS-2 saja',
              'IgM-capture ELISA kuda & sel Vero selama 72 jam'
            ],
            correctIndex: 0
          },
          {
            title: '3. Konfirmasi Molekuler',
            options: [
              'RT-PCR menargetkan gen 5\' UTR → sintesis cDNA → elektroforesis',
              'PCR konvensional menargetkan DNA untai ganda gen gB',
              'Western blot ekstrak otak pasca digesti Proteinase K'
            ],
            correctIndex: 0
          }
        ],
        labReadout: 'READOUT LAB: ELISA Ag gp80 (+++) & Ab (-) | IPMA sel turbinata (+) sitoplasma cokelat | RT-PCR 5\' UTR = POSITIF BVDV!',
        bullets: [
          '<strong>Deteksi Antigen:</strong> Mikroplate ELISA dilapisi antibodi monoklonal spesifik <strong>gp80</strong>; IPMA memakai <strong>sel turbinata sapi</strong> ((+) sitoplasma cokelat).',
          '<strong>RT-PCR:</strong> Karena BVDV virus RNA, dilakukan ekstraksi RNA → cDNA dengan primer spesifik gen <strong>5\' UTR</strong> → amplifikasi.',
          '<strong>Diagnosis Banding:</strong> PMK, Rinderpest, MCF, Vesicular Stomatitis, <em>Brucella abortus</em>, dan Salmonellosis.'
        ]
      },
      {
        tier: 'mahir',
        type: 'match',
        stepFocus: 'Misi 3 (Mahir): Dekoder 4 Kuadran Serologi & Outcome Kebuntingan',
        instruction: 'Pasangkan setiap hasil lab atau waktu infeksi fetus di kiri dengan status klinis yang tepat di kanan:',
        pairs: [
          { id: 'p1', left: 'ELISA: Antibodi (-) & Antigen (+++)', right: 'Hewan Infeksi Persisten (PI) / imunotoleran' },
          { id: 'p2', left: 'ELISA: Antibodi (+++) & Antigen (++)', right: 'Infeksi akut (2–3 minggu pascainfeksi)' },
          { id: 'p3', left: 'Infeksi fetus 100–150 hari kebuntingan', right: 'Kelainan bawaan: hipoplasia serebelar & cacat mata' },
          { id: 'p4', left: 'PI (NCP sblm lahir) + superinfeksi CP', right: 'Mucosal Disease (diare berdarah fatal 5–7 hari)' }
        ],
        bullets: [
          '<strong>Jebakan Skrining PI:</strong> Hewan PI berstatus <strong>Ab (-) dan Ag (+++)</strong>; jika induk PI bunting, ~90% pedet lahir PI (vs ~10% pada induk non-PI yang terinfeksi saat bunting).',
          '<strong>Biotipe CP vs NCP:</strong> NCP (NY1, Draper, 650 Ind) tidak menimbulkan CPE; CP (Oregon, Singer) memiliki insersi menyerupai <strong>ubiquitin</strong> yang mengaktifkan protease → vakuolisasi & kematian sel dalam 4 hari.',
          '<strong>Infeksi Fetus Dini (&lt;100 hari):</strong> Kematian embrio/fetus, mumifikasi, abortus, atau lahir menjadi pedet PI.'
        ]
      },
      {
        tier: 'master',
        type: 'crisis',
        stepFocus: 'Misi 4 (Master): Audit Strategi Eradikasi BVDV Peternakan',
        instruction: 'Tentukan protokol yang HARUS DITERAPKAN vs yang HARUS DITOLAK untuk membersihkan BVDV dari peternakan:',
        actions: [
          { id: 'a1', text: 'Identifikasi dan eliminasi seluruh sapi Infeksi Persisten (PI) menggunakan uji antigen/RT-PCR', valid: true },
          { id: 'a2', text: 'Jadwalkan vaksinasi pedet setelah antibodi maternal turun (umur 5–6 bulan)', valid: true },
          { id: 'a3', text: 'Gunakan semen bebas BVDV untuk IB serta batasi lalu lintas & pantau sapi baru masuk', valid: true },
          { id: 'a4', text: 'Lakukan skrining antibodi tunggal saja; sapi dengan antibodi (-) langsung dinyatakan bebas PI', valid: false },
          { id: 'a5', text: 'Pertahankan sapi PI di kandang pedet agar bertindak sebagai "vaksin hidup alami"', valid: false }
        ],
        bullets: [
          '<strong>Bahaya Uji Antibodi Tunggal:</strong> Hewan PI justru memiliki hasil <strong>Antibodi (-)</strong> sehingga pasti lolos bila tidak diuji Antigen/PCR!',
          '<strong>Waktu Vaksinasi:</strong> Vaksinasi efektif diberikan setelah antibodi maternal turun pada usia <strong>5–6 bulan</strong>.',
          '<strong>Sumber Penularan:</strong> Sapi PI mengekskresikan virus terus-menerus melalui leleran hidung, liur, tinja, urin, air susu, dan semen.'
        ]
      }
    ]
  },
  {
    id: 3,
    shortTitle: 'Vector-Borne & Arbovirus',
    title: 'Kasus 3: Ensefalitis Kuda, Abortus Babi & Ancaman Caplak',
    species: 'Kuda, Babi, Sapi & Burung',
    summaryDesc: 'Transmisi mekanis vs biologis (EIP), Asfarviridae (arbovirus DNA), amplifier vs dead-end host (JE, WNV), PRNT & biosafety.',
    dossier: {
      caseName: 'Berkas #03 — Investigasi Lahan Basah & RPH Regional',
      field: [
        'Pasca curah hujan ekstrem & suhu hangat, peternakan babi dekat sawah mengalami badai abortus.',
        'Dua minggu kemudian, kuda di sekitar lokasi mengalami ensefalitis fatal & banyak gagak mati.',
        'Di RPH daerah lain, tukang jagal mengalami demam berdarah hebat pasca kontak caplak Hyalomma pada sapi sehat.'
      ],
      clinical: [
        'Babi betina: abortus, mumifikasi, lahir mati; pejantan (boars): orkitis & kualitas semen turun.',
        'Kuda (10% kasus WNV/JE): ataksia, kelemahan, fasikulasi otot, recumbency, ensefalitis.',
        'Manusia pada CCHF mengalami demam hemoragik (CFR 10–40%), sedangkan ternak tanpa gejala.'
      ],
      lab: [
        'PCR darah EDTA pada kuda ensefalitis memberi hasil NEGATIF, namun otak & IgM ELISA POSITIF.',
        'ELISA Flavivirus sering menunjukkan reaksi silang antarspesies virus.',
        'Arbovirus butuh Extrinsic Incubation Period (EIP) 7–14 hari di tubuh vektor sebelum infektif.'
      ]
    },
    takeaways: [
      'Transmisi mekanis (lalat pengisap darah: LSD, EIA, Surra; menit–jam) vs Biologis (Arbovirus: replikasi + EIP 7–14 hari, infektif seumur hidup).',
      'Satu-satunya arbovirus dsDNA adalah African Swine Fever Virus (Asfarviridae, caplak lunak Ornithodoros).',
      'JE (Culex tritaeniorhynchus): reservoir burung kuntul/cangak, amplifier BABI, dead-end KUDA & MANUSIA.',
      'Viremia rendah di dead-end host membuat PCR darah bisa negatif → pakai IgM-capture ELISA / jaringan otak; konfirmasi silang Flavivirus pakai PRNT.'
    ],
    steps: [
      {
        tier: 'pemula',
        type: 'evidence',
        stepFocus: 'Misi 1 (Pemula): Koleksi 3 Bukti Konsep Arbovirus & Vektor',
        instruction: 'Pilih 3 kartu bukti yang benar mengenai biologi transmisi VBD dan klasifikasi arbovirus:',
        neededCount: 3,
        cards: [
          { id: 'e1', label: 'Satu-satunya Arbovirus DNA', detail: 'African Swine Fever Virus (Asfarviridae, dsDNA) pada caplak lunak Ornithodoros', isCorrect: true },
          { id: 'e2', label: 'Syarat Transmisi Biologis', detail: 'Virus bereplikasi di vektor melewati midgut & kelenjar saliva (EIP 7–14 hari)', isCorrect: true },
          { id: 'e3', label: 'Transmisi Mekanis Klasik', detail: 'Lalat pengisap darah menularkan LSD, EIA, & Surra dalam menit–jam tanpa replikasi', isCorrect: true },
          { id: 'e4', label: 'Pengaruh Suhu pada EIP', detail: 'Suhu lingkungan yang lebih tinggi memperpanjang EIP hingga 60 hari', isCorrect: false },
          { id: 'e5', label: 'Dead-End Host Amplifier', detail: 'Kuda menghasilkan viremia tertinggi pada JE untuk menginfeksi ribuan nyamuk baru', isCorrect: false },
          { id: 'e6', label: 'Kontak Feses Langsung', detail: 'Japanese Encephalitis menular antarmanusia tanpa vektor nyamuk Culex', isCorrect: false }
        ],
        bullets: [
          '<strong>EIP (Extrinsic Incubation Period):</strong> Umumnya 7–14 hari (memendek bila suhu hangat dalam rentang optimal vektor).',
          '<strong>Pemeliharaan Vertikal:</strong> <em>Transovarial</em> (induk → telur, contoh RVF-Aedes, CCHF-Hyalomma) & <em>Transstadial</em> (larva–nimfa–dewasa pada caplak).',
          '<strong>Arbovirus Penting:</strong> Semua ber-RNA kecuali <strong>Asfarviridae (ASF)</strong> yang ber-dsDNA.'
        ]
      },
      {
        tier: 'menengah',
        type: 'lab',
        stepFocus: 'Misi 2 (Menengah): Rakit Pipeline Diagnostik Ensefalitis Kuda (JE/WNV)',
        instruction: 'Kuda menunjukkan gejala ensefalitis namun PCR darah negatif. Rakit protokol sampel & uji yang tepat:',
        slots: [
          {
            title: '1. Sampel Antemortem / Postmortem',
            options: [
              'Serum (untuk IgM / paired 2–3 mgg) atau Otak & Medula Spinalis',
              'Hanya darah EDTA ulang karena viremia kuda berlangsung 3 bulan',
              'Keropeng kulit kaki dalam larutan formalin 10%'
            ],
            correctIndex: 0
          },
          {
            title: '2. Uji Screening Cepat Kuda',
            options: [
              'IgM-capture ELISA serum (atau RT-PCR / IHC jaringan otak)',
              'Uji aglutinasi cepat antigen gp80',
              'Inokulasi pada sel IB-RS-2 khusus virus babi'
            ],
            correctIndex: 0
          },
          {
            title: '3. Konfirmasi Reaksi Silang',
            options: [
              'Plaque Reduction Neutralization Test (PRNT)',
              'Pewarnaan Giemsa apus darah tipis',
              'Pengulangan ELISA yang sama pada suhu 72°C'
            ],
            correctIndex: 0
          }
        ],
        labReadout: 'READOUT LAB: IgM-capture ELISA kuda (+) | RT-PCR otak (+) | Uji PRNT membedakan JEV dari WNV dengan jelas!',
        bullets: [
          '<strong>Jebakan Viremia:</strong> Pada <em>dead-end hosts</em> (kuda/manusia), viremia sangat rendah sehingga PCR darah EDTA sering <strong>negatif palsu</strong>.',
          '<strong>Sampel Tepat:</strong> Darah EDTA cocok untuk fase viremia (BT, AHS, EHD, BEF, RVF); untuk abortus kongenital (Akabane/Schmallenberg/BTV) pakai <strong>serum pre-kolostral & otak fetus</strong>.',
          '<strong>PRNT:</strong> Wajib dipakai untuk mengonfirmasi reaksi silang antar-Flavivirus pada ELISA.'
        ]
      },
      {
        tier: 'mahir',
        type: 'match',
        stepFocus: 'Misi 3 (Mahir): Matriks Peran Inang & Pasangan Vektor-Patogen',
        instruction: 'Pasangkan setiap penyakit tular vektor di kiri dengan vektor/inang khasnya di kanan:',
        pairs: [
          { id: 'p1', left: 'Japanese Encephalitis (JEV)', right: 'Culex tritaeniorhynchus | Reservoir kuntul | Amplifier babi' },
          { id: 'p2', left: 'West Nile Virus (WNV)', right: 'Culex pipiens | Kematian gagak (Corvidae) & raptors' },
          { id: 'p3', left: 'Bluetongue, AHS, EHD, Akabane', right: 'Vektor agas penghisap darah (Culicoides)' },
          { id: 'p4', left: 'Crimean-Congo HF (CCHF)', right: 'Caplak Hyalomma | Ternak tanpa gejala, CFR manusia 10–40%' }
        ],
        bullets: [
          '<strong>Amplifying Host:</strong> Babi (JE), burung pengicau (WNV/EEE), kuda (epizootik VEE), ruminansia (RVF).',
          '<strong>Dead-End Host:</strong> Kuda & manusia (JE, WNV, EEE, WEE); pada sapi terinfeksi JEV tidak ada gejala.',
          '<strong>Regional 2019–2026:</strong> ASF Sumut (2019), AHS Thailand (2020), LSD Riau (2022) & Bali (Jan 2026), JE peternakan babi Australia (2022).'
        ]
      },
      {
        tier: 'master',
        type: 'crisis',
        stepFocus: 'Misi 4 (Master): Audit Biosafety & Pengendalian VBD One Health',
        instruction: 'Audit 5 langkah respons terpadu terhadap wabah arbovirus & TBDs (CCHF/JE/RVF):',
        actions: [
          { id: 'a1', text: 'Tangani sampel suspek RVF dan CCHF hanya di fasilitas dengan tingkat biosafety tinggi', valid: true },
          { id: 'a2', text: 'Lindungi atau relokasi inang penguat (babi) jauh dari permukiman & kandang kuda untuk menekan spillover JEV', valid: true },
          { id: 'a3', text: 'Terapkan surveilans terpadu: perangkap cahaya CDC, dipper larva, flagging caplak, ayam sentinel & pooled PCR vektor', valid: true },
          { id: 'a4', text: 'Pencet caplak Hyalomma yang menempel di sapi dengan tangan telanjang lalu periksa darahnya di meja terbuka', valid: false },
          { id: 'a5', text: 'Nyatakan daerah bebas WNV cukup dengan hasil serologi hewan yang sudah pernah divaksinasi', valid: false }
        ],
        bullets: [
          '<strong>Risiko CCHF:</strong> Penyembelihan ternak, memecah/memencet caplak dengan tangan, dan perawatan RS memicu penularan fatal ke manusia.',
          '<strong>Kontrol Vektor:</strong> Kandangkan ternak saat senja & fajar, pakai repelen/pour-ons, hilangkan genangan larva, dan terapkan IPM akarisida.',
          '<strong>Catatan Seropositif:</strong> Hewan yang telah divaksinasi dapat menunjukkan hasil seropositif meski tidak sedang terinfeksi.'
        ]
      }
    ]
  },
  {
    id: 4,
    shortTitle: 'Vesicular Stomatitis (VSV)',
    title: 'Kasus 4: Lesi Vesikular Lintas Spesies (Kuda, Sapi & Babi)',
    species: 'Kuda, Sapi, Babi & Petugas',
    summaryDesc: 'Rhabdoviridae berbentuk peluru (N-P-M-G-L), DDx wajib vs PMK/SVD/VES, transport TBTB/MEM & pola CPE 3 lini sel.',
    dossier: {
      caseName: 'Berkas #04 — Peternakan Campuran Awal Kemarau',
      field: [
        'Kasus melonjak akhir musim hujan / awal kemarau saat lalat pasir & lalat hitam melimpah.',
        'Menyerang kuda, sapi, dan babi dewasa (hewan <1 tahun jarang sakit); di iklim sedang berhenti saat frost pertama.',
        'Dua petugas kandang mengalami demam mirip influenza namun TANPA vesikel di kulit.'
      ],
      clinical: [
        'Vesikel mudah pecah menjadi erosi/ulkus di lidah, gusi, moncong babi, pita koroner (pincang), dan puting (mastitis).',
        'Hipersalivasi, anoreksia, produksi susu turun; umumnya sembuh sendiri dalam ±2 minggu.',
        'Secara klinis pada sapi & babi TIDAK bisa dibedakan dari Foot-and-Mouth Disease (PMK)!'
      ],
      lab: [
        'Titer virus tertinggi ada pada cairan vesikel, flap epitel, dan saliva (viremia sering rendah/tak terdeteksi).',
        'Antibodi spesifik mulai terdeteksi hari ke-4–8 pascainfeksi (LP-ELISA, C-ELISA, VNT, CFT).',
        'Isolat diinokulasi pada 3 lini sel WOAH: Vero, BHK-21, dan IB-RS-2 (diamati 48–72 jam).'
      ]
    },
    takeaways: [
      'VSV (Vesiculovirus, Rhabdoviridae): virion peluru (±180×65 nm), −ssRNA (3\'–N–P–M–G–L–5\'); serotipe utama VSNJV & VSIV.',
      'Zoonosis: gejala mirip influenza pada manusia (umumnya tanpa vesikel). Kuda rentan VSV, tetapi TIDAK rentan FMD/PMK.',
      'Pola CPE (WOAH): VSV tumbuh di Vero, BHK-21, & IB-RS-2; FMDV di BHK-21 & IB-RS-2; SVDV hanya di IB-RS-2.',
      'Pengiriman sampel (TBTB/MEM/buffer fosfat): ice pack jika tiba ≤48 jam; dry ice (beku) jika >48 jam.'
    ],
    steps: [
      {
        tier: 'pemula',
        type: 'evidence',
        stepFocus: 'Misi 1 (Pemula): Koleksi 3 Bukti Struktur & Zoonosis VSV',
        instruction: 'Pilih 3 kartu bukti yang benar mengenai virion, protein, dan sifat zoonotik VSV:',
        neededCount: 3,
        cards: [
          { id: 'e1', label: 'Morfologi & Genom', detail: 'Virion bentuk peluru (±180×65 nm), beramplop, −ssRNA tersusun 3\'–N–P–M–G–L–5\'', isCorrect: true },
          { id: 'e2', label: 'Peran 5 Protein', detail: 'G = spike perlekatan/fusi; N–P–L = kompleks RdRp; M = perakitan & budding', isCorrect: true },
          { id: 'e3', label: 'Profil Zoonosis', detail: 'Bersifat zoonotik dengan gejala mirip influenza pada manusia umumnya tanpa vesikel', isCorrect: true },
          { id: 'e4', label: 'Terjemahan Langsung', detail: 'Genom RNA sense-negatif langsung diterjemahkan ribosom inang tanpa RdRp', isCorrect: false },
          { id: 'e5', label: 'Spesifisitas Inang', detail: 'Hanya menyerang pedet & anak kuda umur <1 tahun dan kebal pada hewan dewasa', isCorrect: false },
          { id: 'e6', label: 'Status Non-Zoonotik', detail: 'Tidak menular ke manusia sehingga pekerja lab tidak perlu memakai APD', isCorrect: false }
        ],
        bullets: [
          '<strong>Serotipe Utama:</strong> <em>New Jersey vesiculovirus</em> (VSNJV, mayoritas kasus klinis) & <em>Indiana vesiculovirus</em> (VSIV), plus Cocal & Alagoas.',
          '<strong>Strategi Replikasi:</strong> Karena −ssRNA, kompleks N–P–L (RdRp) harus menyalin genom menjadi mRNA dan cetakan (+) lebih dulu.',
          '<strong>Fidelitas RdRp Rendah:</strong> Populasi VSV mudah membentuk variasi genetik/quasispecies; puncak replikasi 24–48 jam.'
        ]
      },
      {
        tier: 'menengah',
        type: 'lab',
        stepFocus: 'Misi 2 (Menengah): Rakit Pipeline Sampel & Transport VSV',
        instruction: 'Waktu pengiriman ke laboratorium rujukan diperkirakan memakan waktu 72 jam (>48 jam). Susun protokol sampel yang benar:',
        slots: [
          {
            title: '1. Sampel Terbaik',
            options: [
              'Cairan vesikel, epitel penutup vesikel utuh, atau flap epitel/swab lesi baru',
              'Hanya sampel urin dan feses kering dari lantai kandang',
              'Darah EDTA karena viremia VSV selalu tinggi selama 3 minggu'
            ],
            correctIndex: 0
          },
          {
            title: '2. Media & Suhu (>48 jam)',
            options: [
              'Media TBTB / MEM / buffer fosfat → kirim BEKU dengan dry ice',
              'Masukkan ke alkohol 70% dan kirim dengan ice pack biasa',
              'Media formalin 10% pada suhu kamar agar epitel mengeras'
            ],
            correctIndex: 0
          },
          {
            title: '3. Konfirmasi Cepat & Isolasi',
            options: [
              'RT-PCR, IS-ELISA (antigen), & kultur sel Vero / BHK-21 / IB-RS-2',
              'Pewarnaan Congo Red & digesti Proteinase K',
              'Uji ELISA gE untuk membedakan sapi vaksin vs terinfeksi'
            ],
            correctIndex: 0
          }
        ],
        labReadout: 'READOUT LAB: IS-ELISA & RT-PCR (+) VSV | Kultur sel 48–72 jam menunjukkan CPE pada Vero (+), BHK-21 (+), dan IB-RS-2 (+)!',
        bullets: [
          '<strong>Aturan Suhu WOAH:</strong> Pakai <strong>ice pack</strong> bila tiba ≤48 jam; bekukan dengan <strong>dry ice</strong> bila perjalanan >48 jam (alternatif ruminansia tanpa vesikel: cairan probang).',
          '<strong>Vektor Terkuat:</strong> <em>Lutzomyia</em> sand flies (replikasi, gigitan, transovarial), <em>Simulium</em> black flies, dan <em>Culicoides sonorensis</em>.',
          '<strong>Serologi Berpasangan:</strong> Ambil serum jarak 7–14 hari; kenaikan titer 4x mendukung infeksi baru.'
        ]
      },
      {
        tier: 'mahir',
        type: 'match',
        stepFocus: 'Misi 3 (Mahir): Matriks Kultur Sel & Diagnosis Banding Vesikular',
        instruction: 'Pasangkan setiap agen penyakit vesikular di kiri dengan pola CPE / ciri pembedanya di kanan (sesuai WOAH):',
        pairs: [
          { id: 'p1', left: 'Vesicular Stomatitis Virus (VSV)', right: 'CPE pada ketiga sel: Vero, BHK-21, DAN IB-RS-2' },
          { id: 'p2', left: 'Foot-and-Mouth Disease (FMDV)', right: 'CPE pada BHK-21 dan IB-RS-2 (kuda tidak sakit)' },
          { id: 'p3', left: 'Swine Vesicular Disease (SVDV)', right: 'CPE HANYA pada IB-RS-2 (khusus babi)' },
          { id: 'p4', left: 'VES & Senecavirus A', right: 'Diagnosis banding vesikular pada babi; perlu uji lab' }
        ],
        bullets: [
          '<strong>Pesan Klinis Kritis:</strong> Jangan pernah menetapkan VS hanya dari lesi klinis pada sapi atau babi karena identik dengan FMD/PMK!',
          '<strong>Observasi CPE:</strong> Diamati 48–72 jam; bila belum tampak CPE, lakukan <em>blind passage</em> lalu konfirmasi RT-PCR/imunologis.',
          '<strong>IS-ELISA:</strong> Dinyatakan cepat dan relatif murah dalam WOAH Manual untuk identifikasi antigen.'
        ]
      },
      {
        tier: 'master',
        type: 'crisis',
        stepFocus: 'Misi 4 (Master): Audit Penanganan Kasus, Vaksinasi & Pelaporan',
        instruction: 'Audit 5 langkah respons pada kasus suspek VSV dengan petugas yang mulai bergejala flu:',
        actions: [
          { id: 'a1', text: 'Segera koordinasi/lapor otoritas veteriner & batasi perpindahan ternak karena FMD belum disingkirkan', valid: true },
          { id: 'a2', text: 'Berikan terapi suportif (pakan lunak, air, cegah mastitis), disinfeksi fomites & kendalikan serangga vektor', valid: true },
          { id: 'a3', text: 'Wajibkan APD, higiene tangan & containment sesuai analisis risiko untuk melindungi petugas dari zoonosis', valid: true },
          { id: 'a4', text: 'Lakukan vaksinasi massal VSV dengan alasan vaksinnya sudah standar dan pasti memproteksi klinis 100%', valid: false },
          { id: 'a5', text: 'Berikan antivirus spesifik standar VSV lalu izinkan pengiriman sapi keluar daerah keesokan harinya', valid: false }
        ],
        bullets: [
          '<strong>Status Vaksin & Terapi:</strong> Tidak ada terapi antivirus rutin; vaksin inaktif/atenuasi belum diterapkan luas (korelasi proteksi antibodi belum jelas & mengganggu interpretasi serologi).',
          '<strong>Biosafety Zoonosis:</strong> Petugas lab dan kandang wajib memakai APD karena VSV menyebabkan penyakit mirip flu pada manusia.',
          '<strong>One Health:</strong> Gabungkan deteksi dini lesi, perlindungan pekerja, sanitasi kandang, dan surveilans serangga vektor.'
        ]
      }
    ]
  },
  {
    id: 5,
    shortTitle: 'Lumpy Skin Disease (LSD)',
    title: 'Kasus 5: Demam >41°C & Nodul Kulit "Sit-Fast" Sapi Perah',
    species: 'Sapi (Bos taurus) & Kerbau',
    summaryDesc: 'Capripoxvirus (dsDNA replikasi di sitoplasma), vektor mekanis, inklusi intrasitoplasmik vs BoHV-2, dan vaksin Neethling.',
    dossier: {
      caseName: 'Berkas #05 — Koperasi Sapi Perah (Update Indonesia 2022–2026)',
      field: [
        'Masuk Indonesia pertama di Indragiri Hulu, Riau (2022), menyebar ke 21 provinsi, terdeteksi di Bali 13 Jan 2026.',
        'Lalat pengisap darah sangat padat di kandang; sapi Bos taurus berkulit tipis sakit lebih berat dari Bos indicus.',
        'Kontak langsung tanpa vektor tidak efisien; semen pejantan juga dapat mengekskresikan virus lama.'
      ],
      clinical: [
        'Demam akut >41°C (±1 minggu), pembesaran limfonodus superfisial, edema ventral/tungkai.',
        'Nodul kulit multipel keras (firm) berbatas tegas, bagian atas rata, diameter 0,5–5 cm.',
        'Nodul mengalami nekrosis membentuk plug nekrotik ("sit-fast"), ulkus dalam, myiasis, abortus & infertilitas.'
      ],
      lab: [
        'Virus dapat diisolasi dari nodul/keropeng hingga ±35 hari; DNA PCR terdeteksi lebih lama.',
        'Histopatologi menunjukkan vaskulitis dermal, trombosis, dan badan inklusi eosinofilik INTRASITOPLASMIK.',
        'Tidak ada mekanisme latensi dengan reaktivasi; LSDV TIDAK bersifat zoonotik.'
      ]
    },
    takeaways: [
      'LSDV (Capripoxvirus, Poxviridae): virion bata besar, dsDNA linear (~150 kb), bereplikasi di SITOPLASMA (viral factories).',
      'Sampel: biopsi nodul/keropeng dingin 4°C (PCR/isolasi) HARUS terpisah dari sampel formalin 10% (histopatologi).',
      'DDx: Pseudo-LSD (BoHV-2) membentuk sinsitia & inklusi INTRANUKLEAR; TEM tidak bisa membedakan spesies Capripoxvirus.',
      'Tidak zoonotik, tetap wajib biosafety lab! Vaksinasi live attenuated homolog (Neethling) atau heterolog (sheeppox/goatpox).'
    ],
    steps: [
      {
        tier: 'pemula',
        type: 'evidence',
        stepFocus: 'Misi 1 (Pemula): Koleksi 3 Bukti Molekuler & Klinis LSDV',
        instruction: 'Pilih 3 kartu bukti yang benar untuk menegakkan profil agen Lumpy Skin Disease:',
        neededCount: 3,
        cards: [
          { id: 'e1', label: 'Taksonomi & Virion', detail: 'Genus Capripoxvirus (Poxviridae, bersama SPPV & GTPV), bentuk bata 293–299 × 262–273 nm', isCorrect: true },
          { id: 'e2', label: 'Pengecualian Virus DNA', detail: 'Genom dsDNA linear (~150 kb) yang bereplikasi di SITOPLASMA (viral factories)', isCorrect: true },
          { id: 'e3', label: 'Ciri Lesi Kulit Khas', detail: 'Nodul firm rata 0,5–5 cm yang dapat nekrosis membentuk sit-fast + limfadenopati', isCorrect: true },
          { id: 'e4', label: 'Replikasi di Nukleus', detail: 'Menginfeksi ganglion trigeminal dan bereaktivasi laten saat sapi bunting', isCorrect: false },
          { id: 'e5', label: 'Zoonosis Mematikan', detail: 'Menular ke pemerah susu menyebabkan demam hemoragik CFR 40%', isCorrect: false },
          { id: 'e6', label: 'Hanya Menyerang Babi', detail: 'Satu-satunya inang alami adalah babi dan babi hutan liar', isCorrect: false }
        ],
        bullets: [
          '<strong>Keunikan Poxvirus:</strong> Meski bergenom <strong>dsDNA</strong>, LSDV bereplikasi sepenuhnya di <strong>sitoplasma</strong> membentuk <em>viral factories</em> perinuklear.',
          '<strong>Patogenesis:</strong> Menyerang endotel, fibroblas, makrofag, dan perisit → vaskulitis, edema, trombosis, dan nekrosis nodul.',
          '<strong>Dampak Reproduksi:</strong> Abortus/anoestrus pada betina serta infertilitas sementara/permanen dan ekskresi virus di semen pejantan.'
        ]
      },
      {
        tier: 'menengah',
        type: 'lab',
        stepFocus: 'Misi 2 (Menengah): Rakit Pipeline Pengambilan Sampel & Uji LSD',
        instruction: 'Susun kombinasi sampel, aturan pra-analitik, dan metode diagnostik utama untuk konfirmasi cepat LSD:',
        slots: [
          {
            title: '1. Sampel Utama',
            options: [
              'Biopsi nodul kulit / keropeng + darah EDTA (buffy coat) bila viremik',
              'Cairan otak tengah yang difiksasi eter & kloroform',
              'Swab rektal dalam larutan formalin 3% untuk kultur virus'
            ],
            correctIndex: 0
          },
          {
            title: '2. Aturan Pra-Analitik',
            options: [
              'Sampel PCR/isolasi dijaga 4°C; PISAHKAN dari sampel formalin buffer netral 10%',
              'Campurkan seluruh biopsi ke dalam satu botol formalin 10% untuk PCR & histopat',
              'Kirim seluruh sampel pada suhu 37°C agar virus tetap aktif'
            ],
            correctIndex: 0
          },
          {
            title: '3. Konfirmasi Lab Utama',
            options: [
              'PCR / Real-time PCR Capripoxvirus-LSDV (tetap sensitif walau Ab sudah ada)',
              'TEM tunggal untuk membedakan spesies LSDV vs SPPV secara pasti',
              'IgM-capture ELISA khusus kuda'
            ],
            correctIndex: 0
          }
        ],
        labReadout: 'READOUT LAB: Real-time PCR nodul (+) LSDV | Histopatologi: vaskulitis dermal & badan inklusi eosinofilik INTRASITOPLASMIK!',
        bullets: [
          '<strong>Pisah Sampel:</strong> Formalin merusak viabilitas & kualitas amplifikasi—jangan pernah menyatukan sampel PCR/isolasi dengan sampel histopatologi!',
          '<strong>Kekuatan PCR:</strong> Tetap mampu mendeteksi genom LSDV meskipun antibodi netralisasi inang sudah terbentuk.',
          '<strong>Keterbatasan TEM & ELISA:</strong> TEM hanya melihat bentuk poxvirus tanpa membedakan genus/spesies; ELISA antibodi memiliki reaksi silang antar-Capripoxvirus.'
        ]
      },
      {
        tier: 'mahir',
        type: 'match',
        stepFocus: 'Misi 3 (Mahir): Matriks Diagnosis Banding Lesi Nodular Sapi',
        instruction: 'Pasangkan setiap penyakit kulit nodular sapi di kiri dengan ciri pembedanya di kanan:',
        pairs: [
          { id: 'p1', left: 'Lumpy Skin Disease (LSDV)', right: 'Badan inklusi eosinofilik INTRASITOPLASMIK + vaskulitis' },
          { id: 'p2', left: 'Pseudo-LSD (BoHV-2)', right: 'Lebih ringan/superfisial, sinsitia & inklusi INTRANUKLEAR' },
          { id: 'p3', left: 'Bovine Papular Stomatitis', right: 'Disebabkan Parapoxvirus (lesi papular lokal)' },
          { id: 'p4', left: 'Cowpox / Vaccinia', right: 'Orthopoxvirus; jarang & umumnya tidak generalisata' }
        ],
        bullets: [
          '<strong>Pembeda Histopatologi Kunci:</strong> LSDV (Poxvirus) = inklusi <strong>intrasitoplasmik</strong>; BoHV-2 (Herpesvirus) = sinsitia & inklusi <strong>intranuklear</strong>.',
          '<strong>DDx Non-Viral:</strong> Dermatophilosis, dermatofitosis, demodikosis, besnoitiosis, onchocerciasis, gigitan serangga, urtikaria, fotosensitisasi.',
          '<strong>Klinis Penuntun:</strong> Nodul multipel keras (0,5–5 cm) disertai demam tinggi & limfadenopati superfisial sangat mengarah ke LSD.'
        ]
      },
      {
        tier: 'master',
        type: 'crisis',
        stepFocus: 'Misi 4 (Master): Audit Vaksinasi, Biosafety & 5 Langkah Respons Wabah',
        instruction: 'Audit 5 keputusan penanganan wabah LSD berikut: tandai TERAPKAN atau TOLAK:',
        actions: [
          { id: 'a1', text: 'Jalankan 5 langkah respons: Kenali → Pisahkan/isolasi → Laporkan ke dinas → Konfirmasi PCR → Kendalikan lalu lintas & vektor', valid: true },
          { id: 'a2', text: 'Gunakan vaksin live attenuated homolog (strain Neethling) atau heterolog (sheeppox/goatpox) sesuai kebijakan otoritas', valid: true },
          { id: 'a3', text: 'Meski LSDV tidak zoonotik, tetap wajib terapkan biosafety lab saat menangani spesimen & kultur virus', valid: true },
          { id: 'a4', text: 'Berikan obat antivirus spesifik LSD dosis tunggal agar nodul langsung hilang tanpa terapi suportif', valid: false },
          { id: 'a5', text: 'Hentikan kewaspadaan pascavaksinasi karena vaksin Neethling tidak pernah memicu reaksi lokal atau turunnya susu sementara', valid: false }
        ],
        bullets: [
          '<strong>Non-Zoonotik ≠ Bebas Risiko Lab:</strong> Penanganan spesimen dan kultur tetap mengikuti penilaian risiko biologis laboratorium.',
          '<strong>Vaksinasi:</strong> Memanfaatkan proteksi silang genus Capripoxvirus (Neethling / SPPV / GTPV); reaksi lokal, demam ringan & penurunan susu sementara bisa muncul pascavaksin.',
          '<strong>Penatalaksanaan:</strong> Belum ada antivirus spesifik; fokus pada hidrasi, nutrisi, perawatan luka/cegah myiasis, kontrol nyeri, dan cegah infeksi sekunder.'
        ]
      }
    ]
  },
  {
    id: 6,
    shortTitle: 'Emerging & One Health 2026',
    title: 'Kasus 6: Alert Wabah Lintas Batas Asia–Australia (2025–2026)',
    species: 'Multi-Spesies & One Health',
    summaryDesc: 'Drift vs shift, H5N1 clade 2.3.4.4b (sapi perah & Australia Jun 2026), Nipah 2026, PPR di ASEAN, ASF & 5 Pilar Indonesia.',
    dossier: {
      caseName: 'Berkas #06 — Pusat Komando One Health (Situasi 2025–2026)',
      field: [
        'H5N1 2.3.4.4b: ~13.359 anak anjing laut gajah mati di Heard Island (mortalitas s.d. 97%); masuk daratan Australia 20 Jun 2026.',
        'Di AS (>1000 farm) & Belanda (Jan 2026): antibodi/infeksi H5N1 pada sapi perah setelah kucing peternakan mati.',
        'ASEAN & Asia: PPR masuk Vietnam→Thailand (Nov 2025); Nipah di India (Jan 2026) & Bangladesh (Feb 2026).'
      ],
      clinical: [
        'Sapi perah H5N1: tropisme kelenjar mamae → susu turun, kental, berubah warna; virus tinggi di raw milk.',
        'PPR (Morbillivirus caprinae): demam, leleran okulonasal, stomatitis erosif, diare, pneumonia (fatal hingga 100% di ternak naif).',
        'Nipah (Henipavirus, CFR 40–75%): gangguan respirasi & saraf pada babi; fatal pada manusia (nira kurma mentah).'
      ],
      lab: [
        'Indonesia 2026: FMD aktif (Jatim/Riau), LSD menyebar (Bali 13 Jan 2026), ASF endemik 32/38 prov, Rabies darurat Bali (45.365 gigitan).',
        'Indonesia masih bebas PPR dan TIDAK memiliki stok vaksin PPR.',
        'Jepang satu-satunya negara di Asia yang bebas ASF (namun masih ada CSF).'
      ]
    },
    takeaways: [
      'Antigenic drift (mutasi bertahap) vs Antigenic shift (perubahan besar); 70% patogen baru manusia bersifat zoonotik.',
      'H5N1 masuk Australia Jun 2026 lewat burung laut Samudra Selatan (Southern Ocean seabirds), bukan northern shorebird flyway.',
      'H5N1 sapi perah: deteksi dini lewat tangki susu (bulk tank) & pencegahan manusia dengan pasteurisasi susu.',
      '5 Pilar Indonesia: One Health, Karantina (Pre-border/Border/Post-border), 3 Level Biosekuriti, Lab/Surveilans, Pasar Tradisional; lapor iSIKHNAS & WOAH-WAHIS.'
    ],
    steps: [
      {
        tier: 'pemula',
        type: 'evidence',
        stepFocus: 'Misi 1 (Pemula): Koleksi 3 Bukti Mekanisme & Ekologi Emerging',
        instruction: 'Pilih 3 kartu bukti yang akurat mengenai penyakit emerging, evolusi influenza, dan ekologi Nipah:',
        neededCount: 3,
        cards: [
          { id: 'e1', label: 'Proporsi Zoonosis', detail: '70% patogen baru manusia adalah zoonosis; beban ekonomi global ±USD 2–3 triliun/thn', isCorrect: true },
          { id: 'e2', label: 'Antigenic Drift Influenza', detail: 'Akumulasi bertahap mutasi genetik kecil yang menghasilkan varian antigenik baru', isCorrect: true },
          { id: 'e3', label: 'Ekologi Virus Nipah', detail: 'Henipavirus (Paramyxoviridae, CFR 40–75%): reservoir Pteropus, amplifier babi', isCorrect: true },
          { id: 'e4', label: 'Vaksin Nipah Manusia', detail: 'Sudah tersedia vaksin berlisensi luas untuk manusia sejak tahun 1999', isCorrect: false },
          { id: 'e5', label: 'Vektor Nyamuk ASF', detail: 'ASF adalah virus RNA beramplop yang sangat mematikan bagi manusia (CFR 50%)', isCorrect: false },
          { id: 'e6', label: 'Dampak Deforestasi', detail: 'Pembukaan hutan menurunkan kontak satwa liar sehingga menekan risiko spillover', isCorrect: false }
        ],
        bullets: [
          '<strong>Nipah 2026:</strong> 2 kasus di West Bengal, India (Jan 2026) & 1 kasus fatal di Bangladesh (Feb 2026, nira kurma mentah); kelelawar <em>Pteropus</em> ada di Indonesia.',
          '<strong>Faktor Pendorong EID:</strong> Deforestasi (misal Kalimantan Tengah), El Niño, global warming, urbanisasi padat, AMR, dan perjalanan/perdagangan.',
          '<strong>ASF:</strong> Virus dsDNA (<em>Asfarviridae</em>), tidak berbahaya bagi manusia, mortalitas hingga 100% pada babi.'
        ]
      },
      {
        tier: 'menengah',
        type: 'lab',
        stepFocus: 'Misi 2 (Menengah): Rakit Surveilans H5N1 Sapi Perah & Rute Selatan',
        instruction: 'Berdasarkan pembaruan H5N1 clade 2.3.4.4b (2024–2026), rakit strategi surveilans & pencegahan yang tepat:',
        slots: [
          {
            title: '1. Sampel Surveilans Sapi Perah',
            options: [
              'Pemeriksaan susu dari tangki penampungan susu (bulk tank) untuk deteksi dini',
              'Biopsi tanduk sapi jantan pada musim kemarau saja',
              'Hanya sampel feses kucing setelah wabah berlangsung 6 bulan'
            ],
            correctIndex: 0
          },
          {
            title: '2. Fokus Jalur Migrasi (2026)',
            options: [
              'Pantau burung laut Samudra Selatan (Southern Ocean seabirds) & pantai utara',
              'Fokus 100% hanya pada northern shorebird flyway karena jalur selatan mustahil',
              'Hentikan surveilans unggas liar dan alihkan ke nyamuk sawah'
            ],
            correctIndex: 0
          },
          {
            title: '3. Perlindungan Kesehatan Publik',
            options: [
              'Pasteurisasi susu, buang susu sapi terinfeksi, & edukasi bahaya raw milk',
              'Anjurkan konsumsi susu mentah hangat dari sapi yang kental susunya',
              'Vaksinasi ternak dengan vaksin PPR untuk menetralkan H5N1'
            ],
            correctIndex: 0
          }
        ],
        labReadout: 'READOUT SURVEILANS: Deteksi dini bulk milk tank (+) H5N1 B3.13/D1.1 | Pasteurisasi menginaktivasi virus di susu & melindungi pekerja/kucing!',
        bullets: [
          '<strong>H5N1 Sapi Perah:</strong> Genotipe B3.13 & D1.1 (>1000 farm AS; antibodi di Friesland, Belanda Jan 2026 setelah kematian kucing peternakan).',
          '<strong>Pelajaran Australia (20 Jun 2026):</strong> Deteksi pertama (<em>brown skua</em> & <em>giant petrel</em>) masuk lewat rute burung laut Samudra Selatan!',
          '<strong>Susu Mentah:</strong> Virus diekskresikan tinggi di kelenjar mamae/raw milk; cegah penularan dengan pasteurisasi.'
        ]
      },
      {
        tier: 'mahir',
        type: 'match',
        stepFocus: 'Misi 3 (Mahir): Matriks Situasi Wabah Asia & Indonesia 2025–2026',
        instruction: 'Pasangkan setiap wilayah/penyakit pada periode 2025–2026 di kiri dengan status epidemiologisnya di kanan:',
        pairs: [
          { id: 'p1', left: 'PPR (Vietnam → Thailand Nov 2025)', right: 'Pertama masuk ASEAN; RI bebas & tidak punya stok vaksin' },
          { id: 'p2', left: 'ASF di Asia (2025–2026)', right: 'RI 32/38 prov (stop babi Spanyol); Taiwan Okt 2025; Jepang bebas' },
          { id: 'p3', left: 'LSD & Rabies di Bali (2026)', right: 'LSD masuk Bali 13 Jan 2026; Rabies Darurat (45.365 gigitan)' },
          { id: 'p4', left: 'Korea Selatan (Jan–Mar 2026)', right: 'Hadapi 3 wabah serentak: FMD, ASF, & HPAI (9,8 juta ayam)' }
        ],
        bullets: [
          '<strong>PPR (Goat Plague):</strong> Target eradikasi global FAO/WOAH tahun 2030; karena RI tidak punya stok vaksin, deteksi dini & cegah perdagangan ilegal adalah pertahanan utama.',
          '<strong>FMD di Indonesia 2026:</strong> Meningkat menjelang Idul Adha (Jatim 839 kasus Jan, Riau 758 Mei); alokasi ±5,6 juta dosis vaksin.',
          '<strong>Avian Influenza RI:</strong> Endemik (clade 2.1.3, 2.3.2.1c, 2.3.4.4b, & H9N2); belum ada laporan kasus manusia sejak 2019.'
        ]
      },
      {
        tier: 'master',
        type: 'crisis',
        stepFocus: 'Misi 4 (Master): Audit 5 Pilar Indonesia, CDC-CFA & Pelaporan',
        instruction: 'Audit 5 kebijakan respons wabah nasional & One Health berikut:',
        actions: [
          { id: 'a1', text: 'Hitung risiko CDC-CFA dengan menggabungkan Likelihood × Impact (Who, What, When, Where)', valid: true },
          { id: 'a2', text: 'Tegakkan pengawasan karantina (Pre-border, Border, Post-border) & 3 level biosekuriti (Konseptual, Struktural, Operasional)', valid: true },
          { id: 'a3', text: 'Laporkan penyakit wajib lapor via iSIKHNAS / Dinas / Balai Veteriner & tingkat global ke WOAH-WAHIS', valid: true },
          { id: 'a4', text: 'Izinkan pemberian pakan sisa makanan ilegal (swill feeding) pada babi untuk menekan biaya pakan', valid: false },
          { id: 'a5', text: 'Abaikan pengawasan pasar tradisional dan hilangkan APD karena kasus belum tercatat pada manusia', valid: false }
        ],
        bullets: [
          '<strong>5 Pilar Indonesia:</strong> (1) One Health, (2) Karantina Pre/Border/Post-border, (3) 3 Level Biosekuriti, (4) Lab & Surveilans, (5) Pengawasan Pasar Tradisional.',
          '<strong>Peran Dokter Hewan:</strong> <em>Detect & report</em>, <em>Biosecurity</em> (<em>no swill feeding</em>), <em>Vaccination</em>, <em>Vector control</em>, dan <em>Protect people</em> (APD & edukasi raw diets/milk).',
          '<strong>Dampak Sejarah:</strong> Outbreak HPAI 2005–2009 merugikan Indonesia hingga Rp 4 triliun.'
        ]
      }
    ]
  },
  {
    id: 7,
    shortTitle: 'SFTS (Dabie bandavirus)',
    title: 'Kasus 7: Ikterus Kucing & Risiko Fatal Dokter Hewan',
    species: 'Kucing, Anjing, Caplak & Vet',
    summaryDesc: 'Dabie bandavirus (Phenuiviridae, 3 segmen ambisense), vektor Haemaphysalis longicornis, viral load kucing & kasus Mie 2025.',
    dossier: {
      caseName: 'Berkas #07 — Klinik Hewan Kesayangan (Peringatan Kasus Mie 2025)',
      field: [
        'Kucing sering keluar ke semak; pemilik sempat menemukan caplak di telinga sebelum kucing sakit akut.',
        'Puncak kasus kucing di iklim sedang terjadi Maret–Mei; inkubasi manusia 6–14 hari pasca gigitan caplak.',
        'Tahun 2025 di Prefektur Mie, Jepang: seorang dokter hewan meninggal setelah merawat kucing SFTS.'
      ],
      clinical: [
        'Kucing: demam tinggi, anoreksia, letargi, muntah, dan IKTERUS jelas di sklera, gusi, & daun telinga.',
        'Hematologi: trombositopenia berat, leukopenia, serta kenaikan enzim hati, CK, dan bilirubin.',
        'Nekropsi kucing: splenomegali, hepatomegali, erosi mukosa lambung, & perdarahan limfonodus mesenterika.'
      ],
      lab: [
        'Viral load pada darah kucing fatal bisa mencapai 10¹¹ salinan RNA virus/mL darah total.',
        'Anjing umumnya subklinis (~52% seropositif), namun dapat mengalami sakit berat/mati & menularkan.',
        'Di Asia Tenggara telah terdokumentasi di Thailand, Vietnam, Myanmar; di Indonesia belum terkonfirmasi.'
      ]
    },
    takeaways: [
      'SFTSV (Dabie bandavirus, Phenuiviridae): −ssRNA/ambisense 3 segmen — L (RdRp), M (Gn/Gc), S (N & NSs penghambat interferon).',
      'Vektor utama: Haemaphysalis longicornis (disebarkan lintas benua hingga AS oleh burung migran) & H. flava (aktif di musim dingin).',
      'Fatalitas: Kucing ~60–62,5% (Matsuu et al.), Anjing ~40% (pada kasus bergejala), Manusia 6–12% (penularan langsung dari hewan ke vet!).',
      'Di Indonesia: caplak atau antibodi reaktif saja belum cukup membuktikan transmisi lokal tanpa konfirmasi molekuler terstandar.'
    ],
    steps: [
      {
        tier: 'pemula',
        type: 'evidence',
        stepFocus: 'Misi 1 (Pemula): Koleksi 3 Bukti Genom & Vektor SFTSV',
        instruction: 'Pilih 3 kartu bukti yang benar tentang Dabie bandavirus (SFTSV) dan vektornya:',
        neededCount: 3,
        cards: [
          { id: 'e1', label: 'Taksonomi & Bentuk', detail: 'Dabie bandavirus (Phenuiviridae, genus Bandavirus), sferis beramplop ±80–100 nm', isCorrect: true },
          { id: 'e2', label: 'Genom 3 Segmen Ambisense', detail: 'L (RdRp), M (Gn/Gc), S ambisense mengode NP & NSs (penghambat jalur interferon)', isCorrect: true },
          { id: 'e3', label: 'Vektor Utama & Global', detail: 'Caplak Haemaphysalis longicornis (& H. flava); tersebar jauh lewat burung migran', isCorrect: true },
          { id: 'e4', label: 'Genom dsDNA Non-Segmen', detail: 'Memiliki genom DNA raksasa tanpa segmen sehingga tidak pernah mengalami reasortasi', isCorrect: false },
          { id: 'e5', label: 'Vektor Lalat Pasir', detail: 'Hanya ditularkan secara mekanis oleh lalat rumah tanpa melibatkan caplak', isCorrect: false },
          { id: 'e6', label: 'Sel Target Eritrosit', detail: 'Hanya menyerang sel darah merah matang tanpa memengaruhi sel imun', isCorrect: false }
        ],
        bullets: [
          '<strong>Struktur Genom:</strong> Tiga segmen RNA memungkinkan <strong>reasortasi genetik</strong> saat terjadi ko-infeksi dua genotipe (klaster Tiongkok & Jepang) dalam satu inang.',
          '<strong>Sel Target:</strong> Monosit, makrofag, dan sel B → memicu disregulasi respons imun.',
          '<strong>Siklus Caplak:</strong> Semua tahap (larva, nimfa, dewasa) mengisap darah; burung migran membawa stadium pradewasa melintasi batas negara.'
        ]
      },
      {
        tier: 'menengah',
        type: 'lab',
        stepFocus: 'Misi 2 (Menengah): Rakit Pipeline Diagnostik Klinik SFTS',
        instruction: 'Seekor kucing datang dengan ikterus, demam, dan riwayat caplak. Rakit jalur konfirmasi laboratorium yang benar:',
        slots: [
          {
            title: '1. Sampel Fase Akut',
            options: [
              'Darah, saliva, atau swab pada fase akut infeksi',
              'Potongan feses kering untuk melihat telur cacing',
              'Biopsi jaringan otak postmortem dengan formalin 3%'
            ],
            correctIndex: 0
          },
          {
            title: '2. Profil Hematologi Penuntun',
            options: [
              'Trombositopenia, leukopenia, serta peningkatan enzim hati, CK & bilirubin',
              'Trombositosis masif & penurunan bilirubin darah',
              'Hanya peningkatan eosinofil tanpa perubahan trombosit/leukosit'
            ],
            correctIndex: 0
          },
          {
            title: '3. Uji Konfirmasi Rujukan',
            options: [
              'RT-PCR / real-time RT-PCR, isolasi virus, atau serum berpasangan (IgM/IgG/VN) di lab rujukan',
              'Hanya inspeksi visual warna gusi tanpa pemeriksaan molekuler',
              'Uji ELISA gE khusus Herpesvirus sapi'
            ],
            correctIndex: 0
          }
        ],
        labReadout: 'READOUT LAB: Trombositopenia & leukopenia berat | Bilirubin & enzim hati ↑ | Real-time RT-PCR darah (+) Dabie bandavirus!',
        bullets: [
          '<strong>Tingkat Viral Load:</strong> Kucing sakit berat dapat membawa hingga <strong>10¹¹ salinan RNA/mL darah</strong>—sangat infeksius bagi staf klinik!',
          '<strong>Lab Rujukan:</strong> Konfirmasi wajib dilakukan di laboratorium rujukan dengan fasilitas biosafety yang sesuai.',
          '<strong>Penyakit Wajib Lapor:</strong> Di Jepang, SFTS berstatus penyakit infeksi Kategori IV yang wajib dilaporkan.'
        ]
      },
      {
        tier: 'mahir',
        type: 'match',
        stepFocus: 'Misi 3 (Mahir): Matriks Perbandingan Inang, DDx & Status Regional',
        instruction: 'Pasangkan setiap poin epidemiologi & klinis SFTS di kiri dengan fakta yang akurat di kanan:',
        pairs: [
          { id: 'p1', left: 'Kucing terinfeksi SFTS', right: 'Ikterus berat, viremia ekstrem, fatalitas ±60–62,5%' },
          { id: 'p2', left: 'Anjing terinfeksi SFTS', right: 'Mayoritas subklinis (~52% seropositif), tapi bisa fatal & menular' },
          { id: 'p3', left: 'Diagnosis Banding di Kucing', right: 'Limfoma, hemoplasmosis, dan panleukopenia kucing' },
          { id: 'p4', left: 'Status Indonesia vs ASEAN', right: 'Ada di Thailand/Vietnam/Myanmar; RI belum terkonfirmasi molekuler' }
        ],
        bullets: [
          '<strong>Catatan Statistik:</strong> Angka 62,5% (Matsuu et al., 2019) berasal dari studi tertentu dan tidak otomatis mewakili seluruh kucing terinfeksi.',
          '<strong>Kewaspadaan Indonesia:</strong> Keberadaan caplak atau antibodi reaktif pada uji awal BELUM membuktikan transmisi lokal tanpa konfirmasi molekuler terstandar.',
          '<strong>Peran Dokter Hewan:</strong> Sering menjadi pihak pertama yang menemui kasus sebelum layanan kesehatan masyarakat mendeteksinya.'
        ]
      },
      {
        tier: 'master',
        type: 'crisis',
        stepFocus: 'Misi 4 (Master): Audit Protokol Klinik Anti-Penularan ke Dokter Hewan',
        instruction: 'Berkaca dari kematian dokter hewan di Mie (Jepang 2025), audit 5 tindakan klinik untuk pasien suspek SFTS:',
        actions: [
          { id: 'a1', text: 'Lakukan triase pasien berisiko (riwayat caplak + demam/ikterus), segera isolasi & batasi kontak staf', valid: true },
          { id: 'a2', text: 'Gunakan APD lengkap berbasis penilaian risiko untuk mencegah paparan darah, saliva, dan gigitan', valid: true },
          { id: 'a3', text: 'Terapkan disinfeksi, kelola limbah infeksius, berikan terapi suportif, & lapor segera jika terjadi paparan', valid: true },
          { id: 'a4', text: 'Lepas caplak dengan tangan telanjang lalu periksa rongga mulut kucing tanpa sarung tangan/pelindung wajah', valid: false },
          { id: 'a5', text: 'Berikan terapi antivirus spesifik standar SFTS dosis tunggal dan nyatakan anjing subklinis 100% aman dari penularan', valid: false }
        ],
        bullets: [
          '<strong>Terapi Klinik:</strong> Belum ada terapi antivirus spesifik yang ditetapkan sebagai standar—berikan terapi suportif & monitor hematologi/fungsi organ.',
          '<strong>Rute Penularan Okupasional:</strong> Darah, cairan tubuh, dan gigitan dari kucing maupun anjing terinfeksi dapat menularkan langsung ke dokter hewan.',
          '<strong>Edukasi Pemilik:</strong> Pengendalian caplak rutin pada hewan, pemeriksaan caplak pasca aktivitas luar ruang, dan pakaian pelindung.'
        ]
      }
    ]
  },
  {
    id: 8,
    shortTitle: 'Prion Diseases (TSE)',
    title: 'Kasus 8: Master Ensefalopati Spongiformis Tanpa Asam Nukleat',
    species: 'Sapi, Domba, Rusa & Manusia',
    summaryDesc: 'PrPc vs PrPsc, Proteinase K (PrP 27-30), BSE/Scrapie/Nor98/CWD/vCJD, genetika PRNP & protokol inaktivasi Tabel 32.2.',
    dossier: {
      caseName: 'Berkas #08 — Lab Rujukan Neuro-Patologi & Biohazard Ekstrem',
      field: [
        'Kasus A: Sapi perah 4 tahun dengan riwayat pakan tepung daging-dan-tulang (MBM) mengalami tremor & agresif.',
        'Kasus B: Kawanan domba mengalami pruritus berat hingga wol rontok; kasus Nor98 ditemukan pada domba tua di RPH.',
        'Penyakit berjalan lambat namun 100% fatal tanpa demam maupun reaksi radang.'
      ],
      clinical: [
        'Sapi (BSE): hiperestesia (menendang saat diperah), ataksia tungkai belakang, cemas/frenzy.',
        'Domba (Scrapie klasik): tremor kepala/leher, menggaruk-garuk kulit sampai lecet, gaya berjalan goyah.',
        'Rusa/Elk (CWD): perilaku abnormal, menggertakkan gigi, poliuria, polidipsia, penurunan bobot drastis.'
      ],
      lab: [
        'Agen kebal radiasi UV, DNase, RNase, formaldehida 3%, perebusan 100°C, dan autoklaf 121°C standar.',
        'Digesti Proteinase K pada ekstrak otak meninggalkan fragmen resisten 27–30 kDa (PrP 27-30).',
        'Histopatologi otak: vakuolisasi neuron (spongiformis) & hipertrofi/hiperplasia astrosit TANPA infiltrat radang.'
      ]
    },
    takeaways: [
      'Prion (protein infeksius tanpa DNA/RNA): PrPc (~43% α-heliks, larut) berubah menjadi PrPsc (~43% β-sheet, tak larut, resisten Proteinase K).',
      'Scrapie klasik (ada PrPsc limfoid → biopsi membran niktitans/tonsil >14 bln; genetik kodon 171/136) vs BSE & Nor98 (TIDAK ada PrPsc limfoid).',
      'BSE terkait pakan MBM & menyebabkan FSE (kucing) serta vCJD (manusia muda 19–45 thn, plak florid, pola Western blot identik).',
      'Inaktivasi efektif (Tabel 32.2): 1 M NaOH (>10^6–8), autoklaf 132°C 90 menit (>10^7,4), ekstraksi fenol (>10^6), Na-hipoklorit 0,5% (10^4).'
    ],
    steps: [
      {
        tier: 'pemula',
        type: 'evidence',
        stepFocus: 'Misi 1 (Pemula): Koleksi 3 Bukti Sifat Biokimia Prion',
        instruction: 'Pilih 3 kartu bukti yang benar mengenai sifat protein prion (PrPc vs PrPsc):',
        neededCount: 3,
        cards: [
          { id: 'e1', label: 'Tanpa Asam Nukleat', detail: 'Proteinaceous infectious particle tanpa DNA/RNA; mencit knockout PrP kebal infeksi', isCorrect: true },
          { id: 'e2', label: 'Pergeseran Konformasi', detail: 'PrPc (~43% α-heliks, larut) → PrPsc (~43% β-sheet, tak larut, resisten Proteinase K)', isCorrect: true },
          { id: 'e3', label: 'Agregat Amiloid & SAF', detail: 'Membentuk Scrapie-Associated Fibrils & plak amiloid Congo Red (tanpa respons imun)', isCorrect: true },
          { id: 'e4', label: 'Mutasi Urutan Asam Amino', detail: 'PrPsc memiliki urutan asam amino baru dari virus luar yang berbeda total dengan PrPc', isCorrect: false },
          { id: 'e5', label: 'Inflamasi Purulen Otak', detail: 'Selalu memicu infiltrat neutrofil hebat dan antibodi IgM tinggi dalam darah', isCorrect: false },
          { id: 'e6', label: 'Sensitif DNase & UV', detail: 'Mudah dihancurkan dengan penyinaran UV dan enzim DNase/RNase standar', isCorrect: false }
        ],
        bullets: [
          '<strong>Dua Model Replikasi:</strong> <em>Heterodimer</em> (Prusiner: butuh chaperon hipotetik "Protein X") & <em>Seeding/Nukleasi</em> (Lansbury & Caughey: konversi di permukaan sel/endosom awal).',
          '<strong>PrP 27–30:</strong> Fragmen protein resisten protease hasil perlakuan Proteinase K pada PrPsc.',
          '<strong>Bukti Kritis:</strong> Mencit tanpa gen PrP (knockout) tidak dapat terinfeksi prion; cangkok otak normal ke mencit knockout hanya merusak jaringan cangkoknya.'
        ]
      },
      {
        tier: 'menengah',
        type: 'lab',
        stepFocus: 'Misi 2 (Menengah): Rakit Pipeline Diagnostik BSE Sapi',
        instruction: 'Susun protokol diagnostik yang tepat untuk sapi dewasa suspek BSE (ingat: berbeda dari Scrapie domba!):',
        slots: [
          {
            title: '1. Spesimen Target Utama BSE',
            options: [
              'Postmortem irisan koronal otak tengah, batang otak & medula spinalis servikal',
              'Antemortem biopsi membran niktitans karena PrPsc BSE menumpuk masif di limfoid',
              'Swab nasal dingin dalam media transport TBTB'
            ],
            correctIndex: 0
          },
          {
            title: '2. Temuan Histopatologi Otak',
            options: [
              'Vakuolisasi neuron (spongiformis) + hipertrofi astrosit tanpa radang',
              'Infiltrat sel radang purulen & badan inklusi eosinofilik sitoplasma',
              'Nekrosis vaskular kulit dengan plug sit-fast'
            ],
            correctIndex: 0
          },
          {
            title: '3. Konfirmasi Protein PrPsc',
            options: [
              'IHC antibodi anti-PrP, ELISA otak, & Western blot pasca Proteinase K',
              'RT-PCR gen 5\' UTR dan isolasi pada sel MDBK',
              'Uji PRNT untuk menyingkirkan reaksi silang Flavivirus'
            ],
            correctIndex: 0
          }
        ],
        labReadout: 'READOUT LAB: H&E batang otak = vakuolisasi spongiformis | IHC anti-PrP (+) | Western blot pasca Proteinase K = pita PrP 27–30 khas BSE!',
        bullets: [
          '<strong>Mengapa Tidak Antemortem pada BSE?</strong> Berbeda dengan Scrapie klasik domba (ada PrPsc di limfoid sehingga bisa biopsi membran niktitans/tonsil/rektal >14 bln), pada BSE TIDAK ada akumulasi PrPsc di jaringan limfoid.',
          '<strong>Area Paling Terdampak BSE:</strong> Nukleus otak tengah, batang otak, dan medula spinalis servikal (minimal di korteks serebri/serebelum).',
          '<strong>BSE Atipikal:</strong> Ditemukan sesekali pada sapi tua (≥8 tahun) secara sporadik.'
        ]
      },
      {
        tier: 'mahir',
        type: 'match',
        stepFocus: 'Misi 3 (Mahir): Matriks Spektrum Penyakit Prion Hewan & Manusia',
        instruction: 'Pasangkan setiap penyakit prion di kiri dengan karakteristik kunci & sumbernya di kanan:',
        pairs: [
          { id: 'p1', left: 'Scrapie Klasik (Domba)', right: 'Enzootik (kecuali Australia & NZ); genetik kodon 171 & 136' },
          { id: 'p2', left: 'Nor98 (Scrapie Atipikal)', right: 'Sporadik pada domba tua; akumulasi di serebelum tanpa limfoid' },
          { id: 'p3', left: 'vCJD vs sCJD (Manusia)', right: 'vCJD usia 19–45 thn, plak florid, profil blot identik BSE sapi' },
          { id: 'p4', left: 'GSS & FFI (Familial PRNP)', right: 'Mutasi autosomal dominan PRNP (misal P102L plak Maltese-cross)' }
        ],
        bullets: [
          '<strong>Tiga Pola TSE:</strong> Infeksius (Kuru, iatrogenik CJD, vCJD), Familial (gCJD, GSS, FFI; mutasi PRNP), & Sporadik (~85% CJD, Nor98, BSE atipikal).',
          '<strong>Kaitan BSE → Manusia:</strong> Profil lesi mencit & 1 dari 4 pola Western blot identik antara BSE sapi, FSE kucing, ungulata kebun binatang, dan vCJD.',
          '<strong>Polimorfisme Kodon 129:</strong> Varian M/V (MM/MV/VV) pada gen PRNP memengaruhi kerentanan & masa inkubasi.'
        ]
      },
      {
        tier: 'master',
        type: 'crisis',
        stepFocus: 'Misi 4 (Master): Audit Dekontaminasi Ekstrem (Tabel 32.2) & Kontrol Pakan',
        instruction: 'Meja nekropsi & instrumen terkontaminasi otak suspek BSE. Audit 5 prosedur inaktivasi & pengendalian berikut:',
        actions: [
          { id: 'a1', text: 'Dekontaminasi dengan 1 M NaOH (reduksi >10^6–8) atau autoklaf 132°C selama 90 menit (reduksi >10^7,4)', valid: true },
          { id: 'a2', text: 'Larang total daging, jeroan, & tepung daging-dan-tulang (MBM) asal ruminansia dalam pakan ternak', valid: true },
          { id: 'a3', text: 'Terapkan standar keselamatan lab CJD karena pemerintah Inggris (1997) menetapkan BSE sebagai patogen manusia', valid: true },
          { id: 'a4', text: 'Cukup rendam instrumen dalam formaldehida 3% atau rebus 100°C selama 60 menit untuk menginaktivasi prion', valid: false },
          { id: 'a5', text: 'Anggap jaringan otak yang sudah difiksasi dalam blok histopatologi formalin sudah steril 100% dan aman dibuang biasa', valid: false }
        ],
        bullets: [
          '<strong>Tabel 32.2 Inaktivasi Efektif:</strong> 1 M NaOH (&gt;10⁶⁻⁸), Autoklaf 132°C 90 menit (&gt;10⁷·⁴), Ekstraksi fenol (&gt;10⁶), Na-hipoklorit 0,5% (10⁴).',
          '<strong>Jebakan Fatal Formaldehida:</strong> Formaldehida 3% hanya mengurangi 10² (pemrosesan histopatologi 10²·⁶); sejarah 1935 (>1.500 kasus scrapie dari vaksin otak domba berformalin) membuktikan formalin gagal!',
          '<strong>Dampak Larangan MBM:</strong> Di Inggris kasus BSE turun drastis dari ~6.600 per juta sapi dewasa (1992) menjadi 7,5 per juta (2008).'
        ]
      }
    ]
  }
];

window.POCKETBOOK_DATA = {
  overview: [
    {
      penyakit: 'IBR (BHV-1)',
      famili: 'Herpesviridae / Alphaherpesvirinae (Varicellovirus)',
      genom: 'dsDNA beramplop; replikasi di NUKLEUS',
      inang: 'Sapi (Zoonosis: Tidak)',
      ruteVektor: 'Nasal, kontak, genital/IB (semen); LATEN di ganglia saraf (LR gene)',
      gejalaKhas: '"Red nose", leleran mukopurulen, konjungtivitis, IPV/IPB, abortus',
      ujiUtama: 'Sel MDBK (CPE grape-like), IPMA (+ cokelat), PCR gB, ELISA/VN; DIVA delesi gE'
    },
    {
      penyakit: 'BVDV - MD',
      famili: 'Flaviviridae / Pestivirus',
      genom: 'ssRNA beramplop (40–50 nm); replikasi SITOPLASMA (CD46 & heparan sulfat)',
      inang: 'Sapi, ruminansia, babi (Zoonosis: Tidak)',
      ruteVektor: 'Sekresi, transplasental, semen PI; NCP (PI) + superinfeksi CP → MD',
      gejalaKhas: 'Fetus: hipoplasia serebelar (100–150 hr); MD: diare profus berdarah fatal',
      ujiUtama: 'ELISA Ag (mAb gp80) & Ab (PI: Ab - / Ag +++), IPMA sel turbinata, RT-PCR 5\' UTR'
    },
    {
      penyakit: 'Arbovirus (JE, WNV, ASF, CCHF, BT)',
      famili: 'Flaviviridae, Sedoreoviridae, Phenuiviridae, Nairoviridae, Asfarviridae',
      genom: 'Mayoritas RNA; KECUALI ASF (dsDNA = satu-satunya arbovirus DNA)',
      inang: 'Multi-spesies; JE/WNV/CCHF/RVF = ZOONOSIS (kuda & manusia dead-end pada JE/WNV)',
      ruteVektor: 'Transmisi BIOLOGIS (EIP 7–14 hr): Nyamuk, Culicoides, Caplak (Hyalomma/Ornithodoros)',
      gejalaKhas: 'JE: abortus/orkitis babi, ensefalitis kuda; WNV: mati gagak; CCHF: demam berdarah manusia',
      ujiUtama: 'EDTA darah (viremia), IgM-capture ELISA (kuda), otak (RT-PCR/IHC), konfirmasi ELISA via PRNT'
    },
    {
      penyakit: 'Vesicular Stomatitis (VSV)',
      famili: 'Rhabdoviridae / Vesiculovirus',
      genom: '−ssRNA bentuk peluru (±180×65 nm), gen 3\'–N–P–M–G–L–5\'; sitoplasma',
      inang: 'Kuda, Sapi, Babi (dewasa); ZOONOSIS (mirip flu tanpa vesikel)',
      ruteVektor: 'Kontak langsung, fomites, serangga (Lutzomyia, Simulium, Culicoides); berhenti saat frost',
      gejalaKhas: 'Vesikel & ulkus mulut, moncong babi, pita koroner (pincang), puting; mirip PMK!',
      ujiUtama: 'RT-PCR, IS-ELISA, isolasi pada Vero + BHK-21 + IB-RS-2 (CPE 48–72 jam)'
    },
    {
      penyakit: 'Lumpy Skin Disease (LSD)',
      famili: 'Poxviridae / Chordopoxvirinae (Capripoxvirus)',
      genom: 'dsDNA linear (~150 kb) bentuk bata; replikasi SITOPLASMA (viral factories)',
      inang: 'Sapi (Bos taurus > indicus) & kerbau; Zoonosis: TIDAK',
      ruteVektor: 'Vektor MEKANIS utama (lalat pengisap darah, nyamuk, caplak); semen; tanpa latensi',
      gejalaKhas: 'Demam >41°C, limfadenopati, nodul rata 0,5–5 cm → "sit-fast", infertilitas',
      ujiUtama: 'PCR nodul/keropeng (4°C), histopatologi (formalin 10% terpisah: inklusi intrasitoplasmik)'
    },
    {
      penyakit: 'Emerging (H5N1, Nipah, PPR, ASF)',
      famili: 'Orthomyxoviridae, Paramyxoviridae (Nipah & PPR), Asfarviridae',
      genom: 'H5N1 (−ssRNA 8 seg), Nipah/PPR (−ssRNA), ASF (dsDNA)',
      inang: 'Unggas/sapi perah/kucing/mamalia laut (H5N1); kelelawar/babi/manusia (Nipah); kambing/domba (PPR)',
      ruteVektor: 'Spillover satwa liar, susu mentah (H5N1 sapi), nira/buah (Nipah), produk babi/swill (ASF)',
      gejalaKhas: 'H5N1 sapi: susu kental & kucing mati; PPR: stomatitis erosif & diare; Nipah: respirasi/neuro',
      ujiUtama: 'Surveilans tangki susu (H5N1), RT-PCR, serologi, pelaporan iSIKHNAS & WOAH-WAHIS'
    },
    {
      penyakit: 'SFTS',
      famili: 'Phenuiviridae / Bandavirus (Dabie bandavirus)',
      genom: '−ssRNA / ambisense 3 segmen: L (RdRp), M (Gn/Gc), S (N & NSs anti-IFN)',
      inang: 'Kucing (berat ~60–62,5% fatal), anjing (sering subklinis); ZOONOSIS (CFR 6–12%)',
      ruteVektor: 'Caplak Haemaphysalis longicornis (& H. flava); penularan langsung darah/gigitan ke vet!',
      gejalaKhas: 'Demam akut, muntah, IKTERUS berat (kucing), trombositopenia, leukopenia, enzim hati ↑',
      ujiUtama: 'RT-PCR darah/saliva/swab akut (viral load kucing s.d. 10¹¹/mL), serum berpasangan'
    },
    {
      penyakit: 'Prion Diseases (TSE)',
      famili: 'Tidak berfamili (Partikel protein infeksius / tanpa asam nukleat)',
      genom: 'TIDAK ADA DNA/RNA; PrPc (α-heliks) → PrPsc (β-sheet, resisten Proteinase K)',
      inang: 'Domba/kambing (Scrapie), Sapi (BSE), Rusa/Elk (CWD), Kucing (FSE), Manusia (CJD/vCJD/GSS/FFI)',
      ruteVektor: 'Pakan MBM (BSE), padang rumput/plasenta (Scrapie), genetik PRNP, iatrogenik, sporadik',
      gejalaKhas: 'Progresif 100% fatal: pruritus/wol rontok (Scrapie), hiperestesia/ataksia (BSE), vakuolisasi otak',
      ujiUtama: 'Postmortem irisan otak (IHC anti-PrP, Western blot PrP 27–30, H&E); biopsi limfoid khusus Scrapie (>14 bln)'
    }
  ],
  diagnostics: [
    {
      title: '1. Interpretasi 4 Kuadran Serologi BVDV (ELISA Ag vs Ab)',
      items: [
        'Infeksi Persisten (PI): Antibodi (-) | Antigen (+++) → imunotoleran & sumber infeksi seumur hidup!',
        'Tidak Terinfeksi (Tidak Divaksin): Antibodi (-) | Antigen (-)',
        'Tidak Terinfeksi (Divaksin): Antibodi (+) | Antigen (-)',
        'Infeksi Akut: Antibodi (+++ pada 2–3 minggu pascainfeksi) | Antigen (++)',
        'ELISA Antigen melapisi mikroplate dengan mAb gp80; IPMA pakai sel turbinata sapi ((+) sitoplasma cokelat); RT-PCR target 5\' UTR.'
      ]
    },
    {
      title: '2. Protokol Sampel & Uji Khas IBR (BHV-1) & LSD (LSDV)',
      items: [
        'IBR: Swab dijaga 4°C; SEMEN wajib diencerkan 10x dengan FBS karena sitotoksik pada sel MDBK.',
        'IBR IPMA & PCR gB: IPMA (+) sitoplasma cokelat; PCR (94–95°C, 50–65°C, 72°C) 20–40 siklus.',
        'IBR DIVA (delesi gE): Vaksinasi = anti-gE (-); Terinfeksi = anti-gE (+). Sensitivitas ELISA gE ~70%, tertunda s.d. 42 hari.',
        'LSD: Biopsi nodul/keropeng (4°C untuk PCR/isolasi) HARUS terpisah dari formalin buffer netral 10% (histopatologi).'
      ]
    },
    {
      title: '3. Matriks Sampel Arbovirus & Peringatan Penting',
      items: [
        'Darah EDTA → RT-PCR/isolasi: BT, AHS, EHD, BEF, RVF (fase viremia).',
        'Serum IgM → IgM-capture ELISA: WNV & EEE pada kuda; Otak/medula spinalis → RT-PCR/IHC.',
        'Serum Pre-kolostral & Otak Fetus → Antibodi & RT-PCR: Akabane, Schmallenberg, BTV.',
        'Jebakan: Dead-end hosts berviremia rendah (PCR darah bisa negatif); reaksi silang Flavivirus dikonfirmasi via PRNT; RVF & CCHF butuh biosafety tinggi.'
      ]
    },
    {
      title: '4. Uji VSV, SFTS & Prion (TSE)',
      items: [
        'VSV Transport: TBTB/MEM/buffer fosfat; ice pack bila tiba ≤48 jam, dry ice (beku) bila >48 jam.',
        'SFTS: RT-PCR / real-time RT-PCR darah/saliva/swab akut (kucing hingga 10¹¹ salinan/mL) + trombositopenia, leukopenia, bilirubin/enzim hati ↑.',
        'Prion: BSE tidak ada di jaringan limfoid → irisan koronal otak tengah/batang otak/medula servikal (Western blot PrP 27–30). Scrapie klasik bisa biopsi membran niktitans/tonsil/rektal (>14 bln).'
      ]
    }
  ],
  ddx: [
    {
      title: 'A. Penyakit Vesikular Lintas Spesies (VSV vs FMD/PMK vs SVD vs VES)',
      rows: [
        ['Vesicular Stomatitis (VSV)', 'Kuda, Sapi, Babi (Manusia: flu tanpa vesikel)', 'CPE di Vero, BHK-21, DAN IB-RS-2', 'Secara klinis pada sapi & babi identik PMK; lesi pada KUDA mengarah ke VSV!'],
        ['Foot-and-Mouth Disease (FMD)', 'Sapi, Babi, Domba, Kambing (BUKAN kuda)', 'CPE di BHK-21 dan IB-RS-2', 'Sangat menular, wajib lapor; aktif di RI 2022–2026'],
        ['Swine Vesicular Disease (SVD)', 'Hanya Babi', 'CPE HANYA di IB-RS-2', 'Tidak menyerang sapi atau kuda'],
        ['VES & Senecavirus A', 'Babi', 'Uji molekuler/serologi spesifik', 'Tidak dapat dibedakan hanya dari tampilan lesi']
      ]
    },
    {
      title: 'B. Lesi Nodular Kulit Sapi (LSD vs Pseudo-LSD vs Parapox vs Orthopox)',
      rows: [
        ['Lumpy Skin Disease (LSDV)', 'Capripoxvirus (Poxviridae)', 'Nodul firm rata 0,5–5 cm, limfadenopati, demam >41°C, "sit-fast"', 'Badan inklusi eosinofilik INTRASITOPLASMIK + vaskulitis dermal'],
        ['Pseudo-LSD (BoHV-2)', 'Herpesvirus (bovine herpes mammillitis)', 'Umumnya lebih ringan dan superfisial', 'Pembentukan sinsitia + badan inklusi INTRANUKLEAR'],
        ['Bovine Papular Stomatitis / Pseudocowpox', 'Parapoxvirus', 'Lesi papular/keropeng lokal (mulut/puting)', 'Morfologi virion khas Parapoxvirus'],
        ['Cowpox / Vaccinia', 'Orthopoxvirus', 'Jarang, umumnya tidak generalisata', 'Riwayat paparan & konfirmasi PCR']
      ]
    },
    {
      title: 'C. Penyakit Prion (Scrapie Klasik vs Nor98 vs BSE Klasik vs vCJD vs sCJD)',
      rows: [
        ['Scrapie Klasik', 'Domba/kambing (inkubasi 2–5 thn)', 'Pruritus berat, wol rontok, tremor, ataksia; kodon 171 & 136', 'Ada PrPsc di jaringan limfoid (antemortem >14 bln) & medula'],
        ['Nor98 (Scrapie Atipikal)', 'Domba tua (sering normal klinis)', 'Sporadik, tidak menular antarkawanan', 'Akumulasi di SEREBELUM; TIDAK ada PrPsc limfoid'],
        ['BSE Klasik ("Sapi Gila")', 'Sapi 3–5 thn (pakan MBM)', 'Tremor, hiperestesia, agresif, ataksia hindlimb', 'Lesi otak tengah/batang otak/servikal; TIDAK ada PrPsc limfoid'],
        ['vCJD vs sCJD (Manusia)', 'vCJD: 19–45 thn (~14 bln) | sCJD: ~63 thn (~6 bln)', 'vCJD: gejala psikiatris awal, plak neural florid', 'vCJD memiliki pola Western blot identik dengan BSE sapi & FSE kucing']
      ]
    }
  ],
  situasi: {
    outbreaks: [
      { tanggal: 'Jul–Agst 2025 & Jul 2026', wilayah: 'Vietnam', penyakit: 'ASF', info: '972 kasus (2025) + 514 kasus (pertengahan Jul 2026); seluruh 34 provinsi terdampak.' },
      { tanggal: 'Okt 2025', wilayah: 'Taiwan (Taichung)', penyakit: 'ASF', info: 'Outbreak pertama akibat produk babi ilegal dalam limbah makanan; larangan perdagangan babi.' },
      { tanggal: 'Nov 2025', wilayah: 'Vietnam → Thailand', penyakit: 'PPR', info: 'Pertama masuk kawasan ASEAN. RI masih bebas & TIDAK punya stok vaksin → deteksi dini kunci!' },
      { tanggal: '2025', wilayah: 'Jepang (Prefektur Mie)', penyakit: 'SFTS', info: 'Dokter hewan meninggal dunia setelah menangani kucing terinfeksi SFTS (kucing → manusia).' },
      { tanggal: 'Okt 2025–Jan 2026', wilayah: 'Heard Island', penyakit: 'H5N1 2.3.4.4b', info: '±13.359 anak anjing laut gajah selatan mati (mortalitas hingga 97%).' },
      { tanggal: '13 Jan 2026', wilayah: 'Bali, Indonesia', penyakit: 'LSD', info: 'Deteksi pertama di Bali (masuk RI 2022 di Riau; menyebar ke 21 provinsi).' },
      { tanggal: 'Jan 2026', wilayah: 'Belanda (Friesland)', penyakit: 'H5N1 Sapi Perah', info: 'Antibodi H5N1 ditemukan pada sapi perah setelah kucing di peternakan mati (pertama di luar Amerika Utara).' },
      { tanggal: 'Jan–Feb 2026', wilayah: 'India & Bangladesh', penyakit: 'Nipah', info: '2 kasus di West Bengal, India (Jan); 1 kasus fatal di Bangladesh terkait nira kurma mentah (Feb).' },
      { tanggal: 'Jan–Mei 2026', wilayah: 'Indonesia (Jatim & Riau)', penyakit: 'FMD (PMK)', info: 'Lonjakan menjelang Idul Adha (Jatim 839 kasus Jan, Riau 758 Mei); alokasi ±5,6 juta dosis vaksin.' },
      { tanggal: 'Jan–Agst 2026', wilayah: 'Bali, Indonesia', penyakit: 'Rabies', info: 'Darurat Rabies: 45.365 kasus gigitan & 7 kematian manusia.' },
      { tanggal: 'Jan–Okt 2026', wilayah: 'Indonesia & Filipina', penyakit: 'ASF', info: 'RI 32/38 prov (impor babi Spanyol dilarang Jan 2026); Filipina 24 prov (Okt 2026); Jepang bebas ASF.' },
      { tanggal: '20 Jun 2026', wilayah: 'Australia (WA & SA)', penyakit: 'H5N1 2.3.4.4b', info: 'Deteksi pertama di daratan Australia (brown skua & giant petrel) lewat jalur burung laut Samudra Selatan.' }
    ],
    prionInactivation: [
      { perlakuan: '1 M NaOH', reduksi: '> 10⁶–⁸ (Sangat Efektif)' },
      { perlakuan: 'Autoklaf 132°C selama 90 menit', reduksi: '> 10⁷·⁴ (Sangat Efektif)' },
      { perlakuan: 'Ekstraksi Fenol', reduksi: '> 10⁶ (Sangat Efektif)' },
      { perlakuan: 'Autoklaf 132°C selama 60 menit', reduksi: '10⁶·⁵' },
      { perlakuan: 'Autoklaf 121°C selama 90 menit', reduksi: '10⁵·⁶' },
      { perlakuan: 'Natrium Hipoklorit 0,5%', reduksi: '10⁴' },
      { perlakuan: 'Perebusan 100°C selama 60 menit', reduksi: '10³·⁴ (Tidak Memadai)' },
      { perlakuan: 'Pemrosesan Histopatologik', reduksi: '10²·⁶ (Tetap Infeksius)' },
      { perlakuan: 'Formaldehida 3% / Ekstraksi Eter', reduksi: '10² (Gagal Menginaktivasi)' },
      { perlakuan: 'Pemanasan 80°C 60 mnt / β-propiolakton 1%', reduksi: '10¹ (Tidak Efektif)' }
    ]
  }
};
