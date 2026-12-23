/*
 * Portfolio content. Edit this file to change what the site shows.
 *
 * Every user-facing text is { en: "...", tr: "..." }.
 * Repositories on GitHub that are not listed here (and are not forks) appear
 * automatically in the "More repositories" section.
 */
window.PORTFOLIO = {
  profile: {
    name: "Metehan Öztürk",
    github: "MetehanQF",
    linkedin: "https://www.linkedin.com/in/metehan-%C3%B6zt%C3%BCrk/",
    linkedinLabel: "linkedin.com/in/metehan-öztürk",
    // Leave empty to hide.
    email: "metehanozturk468@gmail.com",
    // Path to a CV PDF per language, e.g. "assets/cv/Metehan_Ozturk_CV_EN.pdf". Empty hides the button.
    cv: { en: "", tr: "" },
    // Shown until the live GitHub count loads.
    publicRepos: 19
  },

  focus: {
    en: ["Embedded systems", "FPGA", "Industrial automation", "RF & microwave"],
    tr: ["Gömülü sistemler", "FPGA", "Endüstriyel otomasyon", "RF ve mikrodalga"]
  },

  categories: [
    { id: "embedded", label: { en: "Embedded", tr: "Gömülü" } },
    { id: "digital", label: { en: "FPGA & digital", tr: "FPGA ve sayısal" } },
    { id: "automation", label: { en: "Automation", tr: "Otomasyon" } },
    { id: "analog", label: { en: "Analog circuits", tr: "Analog devreler" } },
    { id: "rf", label: { en: "RF & microwave", tr: "RF ve mikrodalga" } },
    { id: "vision", label: { en: "Image processing", tr: "Görüntü işleme" } }
  ],

  projects: [
    {
      repo: "application-specific-plc",
      cats: ["embedded", "automation", "analog"],
      status: "progress",
      media: {
        type: "image",
        src: "assets/img/projects/application-specific-plc.webp",
        alt: { en: "3D render of the PLC main board in KiCad", tr: "PLC ana kartının KiCad 3B görünümü" }
      },
      context: { en: "Graduation project · ENG401", tr: "Bitirme projesi · ENG401" },
      title: { en: "Application-Specific PLC", tr: "Uygulamaya Özel PLC" },
      desc: {
        en: "An STM32-based PLC with 24 VDC industrial I/O, programmed in ladder logic through OpenPLC. Design phase complete: main board drawn (ERC/DRC clean), every subsystem proven on perfboard, OpenPLC runtime running on an STM32F407.",
        tr: "24 VDC endüstriyel giriş/çıkışlara sahip, OpenPLC ile ladder diliyle programlanan STM32 tabanlı bir PLC. Tasarım aşaması tamamlandı: ana kart çizildi (ERC/DRC temiz), her alt devre perfboard üzerinde denendi, OpenPLC çalışma zamanı STM32F407 üzerinde çalışıyor."
      },
      points: {
        en: [
          "200 × 140 mm two-layer main board in KiCad",
          "Digital and high-speed counter inputs, short-circuit-protected outputs, relays, 0–10 V / 4–20 mA analog, PT100",
          "RS-485 (Modbus RTU), USB / RS-232 programming port with auto-boot, W5500 Ethernet socket"
        ],
        tr: [
          "KiCad'de 200 × 140 mm, iki katmanlı ana kart",
          "Dijital ve hızlı sayıcı girişleri, kısa devre korumalı çıkışlar, röleler, 0–10 V / 4–20 mA analog, PT100",
          "RS-485 (Modbus RTU), otomatik boot devreli USB / RS-232 programlama portu, W5500 Ethernet soketi"
        ]
      },
      tags: ["STM32", "OpenPLC", "KiCad", "LTspice", "RS-485", "Modbus RTU"],
      links: [
        {
          label: "link.report",
          icon: "file",
          href: {
            en: "https://github.com/MetehanQF/application-specific-plc/blob/main/docs/report/PLC_Graduation_Project_Report_EN.pdf",
            tr: "https://github.com/MetehanQF/application-specific-plc/blob/main/docs/report/PLC_Bitirme_Projesi_Raporu_TR.pdf"
          }
        },
        {
          label: "link.presentation",
          icon: "file",
          href: {
            en: "https://github.com/MetehanQF/application-specific-plc/blob/main/docs/presentation/PLC_Graduation_Presentation_EN.pdf",
            tr: "https://github.com/MetehanQF/application-specific-plc/blob/main/docs/presentation/PLC_Bitirme_Sunumu_TR.pdf"
          }
        },
        { label: "link.fork", icon: "github", href: "https://github.com/MetehanQF/openplc-editor" }
      ]
    },
    {
      repo: "rc-car-stm32-fpga",
      cats: ["embedded", "digital"],
      status: "progress",
      media: {
        type: "image",
        src: "assets/img/projects/rc-car-stm32-fpga.webp",
        alt: { en: "The STM32 version of the RC car", tr: "RC arabanın STM32 sürümü" }
      },
      context: { en: "Personal project · two controllers", tr: "Kişisel proje · iki kontrolcü" },
      title: { en: "RC Car — STM32 and FPGA", tr: "RC Araba — STM32 ve FPGA" },
      desc: {
        en: "A differential-drive car built from scratch — mechanics, power, motor control and radio link — then built a second time with a different controller: an STM32F407 with an ESP32 Bluetooth remote, and an Efinix Trion FPGA in Verilog.",
        tr: "Mekaniği, güç katı, motor kontrolü ve kablosuz bağlantısıyla sıfırdan yapılan diferansiyel sürüşlü bir araç; ardından farklı bir kontrolcüyle ikinci kez kuruldu: ESP32 Bluetooth kumandalı STM32F407 ve Verilog ile Efinix Trion FPGA."
      },
      points: {
        en: [
          "Hand-built 3S2P 18650 battery pack with BMS, BTS7960B motor drivers",
          "FPGA version: FSM-based design, stops within 300 ms on link loss, 2 ms dead-time shoot-through guard",
          "Next: an autonomous rover with Raspberry Pi 5, camera and LiDAR"
        ],
        tr: [
          "BMS'li, elle yapılmış 3S2P 18650 batarya paketi, BTS7960B motor sürücüler",
          "FPGA sürümü: FSM tabanlı tasarım, bağlantı koparsa 300 ms içinde durur, 2 ms ölü zamanlı kısa devre koruması",
          "Sırada: Raspberry Pi 5, kamera ve LiDAR'lı otonom bir rover"
        ]
      },
      tags: ["STM32", "ESP32", "Verilog", "Efinix FPGA", "PWM", "Bluetooth"],
      links: [
        { label: "link.rover", icon: "github", href: "https://github.com/MetehanQF/rc-car-stm32-fpga/tree/main/C-Rover" }
      ]
    },
    {
      repo: "vacuum-packaging-machine-automation",
      cats: ["automation"],
      media: {
        type: "image",
        src: "assets/img/projects/vacuum-packaging-machine-automation.webp",
        alt: { en: "HMI process screen of the packaging machine", tr: "Paketleme makinesinin HMI süreç ekranı" }
      },
      context: { en: "Internship · 2026", tr: "Staj · 2026" },
      title: { en: "Vacuum Packaging Machine Automation", tr: "Vakum Paketleme Makinesi Otomasyonu" },
      desc: {
        en: "Control system for an industrial vacuum tray-sealing machine, built during my 2026 summer internship: the PLC ladder program, a 7-inch operator HMI and the EPLAN electrical schematics.",
        tr: "2026 yaz stajımda geliştirdiğim endüstriyel vakumlu tepsi kapatma makinesinin kontrol sistemi: PLC ladder programı, 7 inç operatör paneli (HMI) ve EPLAN elektrik şemaları."
      },
      points: {
        en: [
          "Eight-step cycle: vacuum, gas flush, PID-controlled heat sealing, venting, film winding",
          "HMI with recipes, manual control and a live process view over RS-485",
          "Seven-sheet EPLAN set: power, PLC I/O, expansion, heating, sensors"
        ],
        tr: [
          "Sekiz adımlı çevrim: vakum, koruyucu gaz, PID kontrollü sıcak yapıştırma, tahliye, film sarma",
          "RS-485 üzerinden reçeteler, manuel kontrol ve canlı süreç ekranı sunan HMI",
          "Yedi sayfalık EPLAN seti: besleme, PLC G/Ç, genişleme modülü, ısıtma, sensörler"
        ]
      },
      tags: ["PLC ladder", "HMI", "EPLAN", "PID", "RS-485", "Pneumatics"],
      links: [
        {
          label: "link.schematic",
          icon: "file",
          href: "https://github.com/MetehanQF/vacuum-packaging-machine-automation/blob/main/docs/electrical-schematic.pdf"
        }
      ]
    },
    {
      repo: "fr4-microstrip-circuits",
      cats: ["rf"],
      media: {
        type: "image",
        src: "assets/img/projects/fr4-microstrip-circuits.webp",
        alt: { en: "Microstrip transmission line board on FR4", tr: "FR4 üzerinde mikroşerit iletim hattı kartı" }
      },
      context: { en: "EEE453 Microwave Techniques · Fall 2026", tr: "EEE453 Mikrodalga Teknikleri · Güz 2026" },
      title: { en: "Microstrip Circuits on FR4", tr: "FR4 Üzerinde Mikroşerit Devreler" },
      desc: {
        en: "Planar microwave circuits designed by hand, verified in Cadence AWR Microwave Office, built with copper tape and SMA connectors on 1.6 mm FR4, and measured with a LibreVNA vector network analyzer.",
        tr: "Elle hesaplanan, Cadence AWR Microwave Office'te doğrulanan, 1,6 mm FR4 üzerine bakır bant ve SMA konnektörlerle kurulan ve LibreVNA vektör network analizörüyle ölçülen düzlemsel mikrodalga devreler."
      },
      points: {
        en: [
          "50 / 75 / 35 Ω lines, a quarter-wave transformer and short/open stubs, 10 MHz – 1.5 GHz",
          "240 Ω → 50 Ω matching: open-stub null at 600.6 MHz (−26 dB), LC network null at 108.9 MHz",
          "Python and MATLAB models: quasi-static microstrip equations, lossy ABCD line model, Smith chart"
        ],
        tr: [
          "50 / 75 / 35 Ω hatlar, çeyrek dalga transformatörü ve kısa/açık devre stub'lar, 10 MHz – 1,5 GHz",
          "240 Ω → 50 Ω uydurma: açık stub ile 600,6 MHz'de −26 dB, LC devresiyle 108,9 MHz'de minimum",
          "Python ve MATLAB modelleri: yarı-statik mikroşerit denklemleri, kayıplı ABCD hat modeli, Smith abağı"
        ]
      },
      tags: ["AWR Microwave Office", "LibreVNA", "Smith chart", "Python", "MATLAB"],
      links: [
        {
          label: "link.report",
          icon: "file",
          href: {
            en: "https://github.com/MetehanQF/fr4-microstrip-circuits/blob/main/01_transmission_lines/report/EEE453_Report_EN.pdf",
            tr: "https://github.com/MetehanQF/fr4-microstrip-circuits/blob/main/01_transmission_lines/report/EEE453_Rapor_TR.pdf"
          }
        }
      ]
    },
    {
      repo: "camera-motion-stabilization",
      cats: ["vision"],
      media: {
        type: "video",
        src: "assets/img/projects/camera-motion-stabilization.mp4",
        poster: "assets/img/projects/camera-motion-stabilization-poster.webp"
      },
      context: { en: "EEE451 Digital Image Processing", tr: "EEE451 Sayısal Görüntü İşleme" },
      title: { en: "Camera Motion Stabilization", tr: "Kamera Hareketi Stabilizasyonu" },
      desc: {
        en: "Removes shake from broadcast video while keeping the operator's intentional pan, tilt and zoom. Camera motion is estimated from background features, smoothed, and the difference is warped away — classical computer vision, no deep learning.",
        tr: "Yayın videolarındaki titremeyi, kameramanın bilinçli pan, tilt ve zoom hareketlerini koruyarak giderir. Kamera hareketi arka plan özniteliklerinden kestirilir, yumuşatılır ve aradaki fark her karede telafi edilir — derin öğrenme olmadan, klasik bilgisayarlı görüyle."
      },
      points: {
        en: [
          "Shi-Tomasi corners → pyramidal Lucas-Kanade optical flow → RANSAC similarity transform",
          "Synthetic test: shake reduced by 97–98 % while intentional motion is kept",
          "Real broadcast clip: 90–95 % of the added translation shake removed"
        ],
        tr: [
          "Shi-Tomasi köşeleri → piramidal Lucas-Kanade optik akış → RANSAC benzerlik dönüşümü",
          "Sentetik testte titreme %97–98 azaldı, bilinçli hareket korundu",
          "Gerçek yayın klibinde eklenen öteleme titremesinin %90–95'i giderildi"
        ]
      },
      tags: ["Python", "OpenCV", "NumPy", "Optical flow", "RANSAC"],
      links: []
    },
    {
      repo: "stm32-imu-altitude-airspeed",
      cats: ["embedded"],
      media: { type: "diagram", id: "stm32" },
      context: { en: "Embedded firmware · three iterations", tr: "Gömülü yazılım · üç aşama" },
      title: { en: "STM32 IMU, Altitude & Airspeed", tr: "STM32 IMU, İrtifa ve Hava Hızı" },
      desc: {
        en: "A sensor board on an STM32F407 that reads a 9-axis IMU, a barometric sensor, a pitot-tube pressure sensor, a power monitor and GPS, and reports attitude, altitude and airspeed over UART. Every driver is written at register level, with no sensor libraries.",
        tr: "STM32F407 üzerinde 9 eksenli IMU, barometrik sensör, pitot tüpü basınç sensörü, güç ölçer ve GPS okuyup yönelim, irtifa ve hava hızını UART üzerinden raporlayan bir sensör kartı. Tüm sürücüler hazır sensör kütüphanesi kullanılmadan, register seviyesinde yazıldı."
      },
      points: {
        en: [
          "Register-level I²C drivers for ADXL345, ITG3200, HMC5883L, BME280 and INA226",
          "Barometric altitude with factory-calibrated BME280 compensation",
          "Pitot-tube airspeed from a bit-banged 24-bit differential pressure ADC"
        ],
        tr: [
          "ADXL345, ITG3200, HMC5883L, BME280 ve INA226 için register seviyesinde I²C sürücüleri",
          "Fabrika kalibrasyon katsayılarıyla düzeltilmiş BME280 ile barometrik irtifa",
          "Bit-bang ile okunan 24 bit diferansiyel basınç ADC'sinden pitot tüpü hava hızı"
        ]
      },
      tags: ["C", "STM32CubeIDE", "I²C", "UART", "GPS / NMEA"],
      links: []
    },
    {
      repo: "vlf-metal-detector",
      cats: ["analog"],
      media: {
        type: "image",
        src: "assets/img/projects/vlf-metal-detector.webp",
        alt: { en: "Detector electronics on perfboard, mounted on a table tennis racket", tr: "Masa tenisi raketine monte edilmiş perfboard üzerindeki dedektör devresi" }
      },
      context: { en: "Course project · analog electronics", tr: "Ders projesi · analog elektronik" },
      title: { en: "VLF Metal Detector", tr: "VLF Metal Dedektörü" },
      desc: {
        en: "A two-coil induction-balance metal detector built from a 555 timer, an LM324 and hand-wound air-core coils on a table tennis racket. No microcontroller — the detection is analog all the way.",
        tr: "555 zamanlayıcı, LM324 ve elle sarılmış hava çekirdekli bobinlerle yapılan, masa tenisi raketine monte edilmiş iki bobinli bir metal dedektörü. Mikrodenetleyici yok — algılama baştan sona analog."
      },
      points: {
        en: [
          "555 astable drives the TX coil at ~4.2 kHz; the RX coil picks up the coupled field",
          "LM324 amplifier, envelope detector and adjustable comparator drive a buzzer and LED",
          "Designed in Proteus, every stage verified on the oscilloscope"
        ],
        tr: [
          "555 astable devre TX bobinini ~4,2 kHz'de sürer; RX bobini kuplajlanan alanı algılar",
          "LM324 yükselteç, zarf dedektörü ve ayarlı karşılaştırıcı buzzer ve LED'i sürer",
          "Proteus'ta tasarlandı, her kat osiloskopla doğrulandı"
        ]
      },
      tags: ["555", "LM324", "Proteus", "Electromagnetics", "Oscilloscope"],
      links: [
        { label: "link.report", icon: "file", href: "https://github.com/MetehanQF/vlf-metal-detector/blob/main/docs/project-report.pdf" }
      ]
    },
    {
      repo: "Density-Traffic-Light",
      cats: ["digital"],
      media: {
        type: "image",
        src: "assets/img/projects/Density-Traffic-Light.webp",
        alt: { en: "Traffic light circuit built from logic ICs on breadboards", tr: "Breadboard üzerinde lojik entegrelerle kurulan trafik lambası devresi" }
      },
      context: { en: "Digital logic · no firmware", tr: "Sayısal mantık · yazılımsız" },
      title: { en: "Density-Based Traffic Light", tr: "Yoğunluğa Göre Çalışan Trafik Lambası" },
      desc: {
        en: "A traffic light controller that gives green to the road with more waiting vehicles — built entirely from discrete logic ICs. Counters, a comparator, flip-flops and 555 timers make the decision; nothing is programmed.",
        tr: "Yeşil ışığı daha çok aracın beklediği yola veren bir trafik lambası kontrolcüsü — tamamen ayrık lojik entegrelerle kuruldu. Kararı sayıcılar, karşılaştırıcı, flip-floplar ve 555 zamanlayıcılar veriyor; hiçbir şey programlanmadı."
      },
      points: {
        en: [
          "555 monostables debounce each vehicle pulse into CD4017 counters",
          "A 74HC85 magnitude comparator picks the busier road",
          "A CD4013 flip-flop state machine prevents any illegal light combination"
        ],
        tr: [
          "555 monostable devreler her araç sinyalini CD4017 sayıcılara temiz darbe olarak iletir",
          "74HC85 büyüklük karşılaştırıcısı daha yoğun yolu seçer",
          "CD4013 flip-flop durum makinesi geçersiz ışık kombinasyonlarını engeller"
        ]
      },
      tags: ["Digital logic", "CD4017", "74HC85", "555", "Proteus"],
      links: [
        { label: "link.report", icon: "file", href: "https://github.com/MetehanQF/Density-Traffic-Light/blob/main/docs/project-report.pdf" }
      ]
    }
  ],

  software: [
    {
      repo: "RoomOS",
      icon: { img: "assets/img/icons/roomos.webp" },
      title: "RoomOS",
      meta: "Apache-2.0 · CI",
      desc: {
        en: "A secure, self-hosted control layer for Home Assistant: tablet-first PWA, native Android client and push alerts. Clients see only logical room IDs — never raw entities or services.",
        tr: "Home Assistant için güvenli, kendi sunucunda çalışan bir kontrol katmanı: tablet öncelikli PWA, yerel Android istemcisi ve anlık bildirimler. İstemciler yalnızca mantıksal oda kimliklerini görür; ham varlıklara veya servislere erişemez."
      },
      tags: ["FastAPI", "React", "TypeScript", "Docker", "PWA"]
    },
    {
      repo: "metehantech-status",
      icon: { svg: "activity" },
      title: "MetehanTech Status",
      meta: { en: "MIT · CI · 231 tests", tr: "MIT · CI · 231 test" },
      desc: {
        en: "Control centre for a two-node home lab: health metrics, alerting with a single delivery path, byte-for-byte verified backups and a resilience harness that tries to break them. Running in production.",
        tr: "İki düğümlü ev laboratuvarı için kontrol merkezi: sağlık metrikleri, tek kanallı uyarı sistemi, bayt bayt doğrulanan yedekler ve bunları bozmaya çalışan bir dayanıklılık test düzeneği. Sürekli çalışır durumda."
      },
      tags: ["Python", "Flask", "SQLite", "systemd", "Docker"]
    },
    {
      repo: "metehantech-homelab",
      icon: { svg: "server" },
      title: "MetehanTech Homelab",
      meta: "MIT · CI",
      desc: {
        en: "A two-node home lab as code: redundant AdGuard DNS with parity and failover tooling, a Mosquitto MQTT broker and Home Assistant — reproducible from Compose files and scripts, with incident write-ups.",
        tr: "Kod olarak iki düğümlü ev laboratuvarı: iki çözücüyü senkron tutan ve yük devretmeyi yöneten araçlarla yedekli AdGuard DNS, Mosquitto MQTT ve Home Assistant — Compose dosyaları ve betiklerle yeniden kurulabilir, olay raporlarıyla birlikte."
      },
      tags: ["Docker Compose", "AdGuard Home", "MQTT", "Raspberry Pi"]
    },
    {
      repo: "metehantech-smart-home",
      icon: { svg: "home" },
      title: "MetehanTech Smart Home",
      meta: { en: "MIT · CI · 59 tests", tr: "MIT · CI · 59 test" },
      desc: {
        en: "Home Assistant automations generated from Python, plus a file bridge for infrastructure HA cannot see. Manual control always wins, and the camera turns off while you are home.",
        tr: "Python'dan üretilen Home Assistant otomasyonları ve HA'nın göremediği altyapı için bir dosya köprüsü. Manuel kontrol her zaman önceliklidir; evdeyken kamera kapanır."
      },
      tags: ["Python", "Home Assistant", "MQTT", "Frigate"]
    },
    {
      repo: "metehantech-tablet-dashboard",
      icon: { svg: "tablet" },
      title: "MetehanTech Tablet Dashboard",
      meta: { en: "MIT · CI · 87 tests", tr: "MIT · CI · 87 test" },
      desc: {
        en: "A wall-tablet Home Assistant dashboard generated from Python: five views, grouped lighting, host monitoring and one palette shared by the cards and the theme.",
        tr: "Python'dan üretilen duvar tableti Home Assistant arayüzü: beş görünüm, gruplu aydınlatma, sunucu izleme ve kartlarla temanın paylaştığı tek renk paleti."
      },
      tags: ["Python", "Home Assistant", "Lovelace", "Code generation"]
    },
    {
      repo: "homelab-toolkit",
      icon: { svg: "wrench" },
      title: "Homelab Toolkit",
      meta: "MIT · CI",
      desc: {
        en: "Four independent, reversible fixes for real Raspberry Pi home-lab failures: USB Wi-Fi lock-ups, swap thrashing, a hidden RDP listener, and a health monitor for the signals generic tools miss.",
        tr: "Gerçek Raspberry Pi ev laboratuvarı arızaları için dört bağımsız ve geri alınabilir çözüm: USB Wi-Fi kilitlenmeleri, swap tıkanması, gizli kalan RDP dinleyicisi ve genel araçların kaçırdığı sinyaller için bir sağlık monitörü."
      },
      tags: ["Bash", "Linux", "systemd", "Networking"]
    },
    {
      repo: "openclaw-auto-resume",
      icon: { svg: "resume" },
      title: "OpenClaw Auto-Resume",
      meta: "MIT · CI",
      desc: {
        en: "Resumes long OpenClaw AI-agent tasks after a provider rate limit — same session, same model, from a recorded checkpoint, without replaying side effects or crossing an approval gate.",
        tr: "Uzun OpenClaw yapay zekâ ajanı görevlerini sağlayıcı limitine takıldıktan sonra sürdürür — aynı oturum, aynı model, kayıtlı kontrol noktasından; yan etkileri tekrarlamadan ve onay adımlarını aşmadan."
      },
      tags: ["Python", "SQLite", "AI agents", "Plugins"]
    },
    {
      repo: "clash-royale-clan-tools",
      icon: { svg: "crown" },
      title: "Clash Royale Clan Tools",
      meta: "MIT · CI",
      desc: {
        en: "A Telegram war bot and a River Race dashboard for a Clash Royale clan: war-day reminders, unused-deck and medal reports, admin-only commands, secrets kept out of every log.",
        tr: "Bir Clash Royale klanı için Telegram savaş botu ve River Race paneli: savaş günü hatırlatmaları, kullanılmayan deste ve madalya raporları, yalnızca yöneticilere açık komutlar; gizli bilgiler hiçbir loga düşmez."
      },
      tags: ["Python", "Flask", "Telegram bot", "REST API"]
    }
  ],

  skills: [
    { ref: "U1", title: { en: "Embedded systems", tr: "Gömülü sistemler" }, items: { en: ["STM32", "ESP32", "Raspberry Pi", "STM32CubeIDE", "Register-level drivers"], tr: ["STM32", "ESP32", "Raspberry Pi", "STM32CubeIDE", "Register seviyesinde sürücüler"] } },
    { ref: "U2", title: { en: "Digital design", tr: "Sayısal tasarım" }, items: { en: ["Verilog", "Efinix Trion FPGA", "FSM design", "CMOS / TTL logic ICs"], tr: ["Verilog", "Efinix Trion FPGA", "Durum makinesi tasarımı", "CMOS / TTL lojik entegreler"] } },
    { ref: "U3", title: { en: "Programming", tr: "Programlama" }, items: ["C", "C++", "Python", "NumPy", "OpenCV", "Matplotlib"] },
    { ref: "U4", title: { en: "Communication & interfaces", tr: "Haberleşme ve arayüzler" }, items: ["UART", "I²C", "SPI", "RS-485", "Modbus RTU", "MQTT"] },
    { ref: "U5", title: { en: "Industrial automation", tr: "Endüstriyel otomasyon" }, items: { en: ["PLC ladder programming", "HMI design", "EPLAN schematics", "OpenPLC"], tr: ["PLC ladder programlama", "HMI tasarımı", "EPLAN şemaları", "OpenPLC"] } },
    { ref: "U6", title: { en: "RF & measurement", tr: "RF ve ölçüm" }, items: { en: ["Cadence AWR Microwave Office", "LibreVNA", "Oscilloscope measurements", "Smith chart"], tr: ["Cadence AWR Microwave Office", "LibreVNA", "Osiloskop ölçümleri", "Smith abağı"] } },
    { ref: "U7", title: { en: "Engineering tools", tr: "Mühendislik araçları" }, items: ["MATLAB", "Simulink", "LTspice", "Proteus", "KiCad", "EPLAN", "Fusion 360"] },
    { ref: "U8", title: { en: "Software & infrastructure", tr: "Yazılım ve altyapı" }, items: ["Linux", "Git", "Docker", "Flask", "FastAPI", "React", "TypeScript", "GitHub Actions"] }
  ],

  about: {
    en: [
      "I am an Electrical & Electronics Engineering student in İstanbul. I work on embedded systems and electronics, with an emphasis on the point where hardware and software meet: microcontroller firmware, analog and digital circuit design, and the control logic that connects sensing to actuation.",
      "My approach is to build complete systems rather than isolated components, and to document what fails as carefully as what works. Each project is developed in iterations, where the problems found in one revision define the requirements for the next.",
      "Alongside the engineering projects, I run a self-hosted Raspberry Pi and Linux environment covering networking, containerised services, monitoring and MQTT-based IoT integration."
    ],
    tr: [
      "İstanbul'da Elektrik-Elektronik Mühendisliği öğrencisiyim. Gömülü sistemler ve elektronik üzerine çalışıyorum; özellikle donanımla yazılımın buluştuğu noktaya odaklanıyorum: mikrodenetleyici yazılımı, analog ve sayısal devre tasarımı ve algılamayı eyleme bağlayan kontrol mantığı.",
      "Tek tek bileşenler yerine eksiksiz sistemler kurmayı, neyin başarısız olduğunu da neyin çalıştığı kadar özenle belgelemeyi tercih ediyorum. Her projeyi aşamalar halinde geliştiriyorum; bir revizyonda bulunan sorunlar bir sonrakinin gereksinimlerini belirliyor.",
      "Mühendislik projelerinin yanında ağ, konteyner tabanlı servisler, izleme ve MQTT tabanlı IoT entegrasyonunu kapsayan, kendi sunucumda çalışan bir Raspberry Pi ve Linux ortamı yönetiyorum."
    ]
  },

  now: [
    {
      title: { en: "Graduation project — Application-Specific PLC", tr: "Bitirme projesi — Uygulamaya Özel PLC" },
      text: {
        en: "Design phase complete (December 2026). Next: PCB manufacturing and assembly, and porting the firmware to the on-board STM32F103.",
        tr: "Tasarım aşaması tamamlandı (Aralık 2026). Sırada PCB üretimi ve montajı, ardından yazılımın karttaki STM32F103'e taşınması var."
      }
    },
    {
      title: { en: "Prototype 02 — autonomous rover", tr: "Prototip 02 — otonom rover" },
      text: {
        en: "A four-wheel vehicle that keeps the STM32 and adds a Raspberry Pi 5, a camera and a LiDAR. Design finished, first hull test-printed.",
        tr: "STM32'yi koruyup Raspberry Pi 5, kamera ve LiDAR ekleyen dört tekerli bir araç. Tasarım bitti, ilk gövdenin test baskısı alındı."
      }
    }
  ],

  interests: {
    en: ["Embedded systems", "Electronics & circuit design", "Control systems", "Microcontrollers & firmware", "FPGA & digital design", "RF & microwave circuits", "Robotics", "Industrial automation", "Hardware–software integration"],
    tr: ["Gömülü sistemler", "Elektronik ve devre tasarımı", "Kontrol sistemleri", "Mikrodenetleyiciler ve gömülü yazılım", "FPGA ve sayısal tasarım", "RF ve mikrodalga devreler", "Robotik", "Endüstriyel otomasyon", "Donanım–yazılım entegrasyonu"]
  }
};

window.I18N = {
  en: {
    "meta.title": "Metehan Öztürk — Electrical & Electronics Engineering Portfolio",
    "meta.description": "Portfolio of Metehan Öztürk, Electrical & Electronics Engineering student in İstanbul: embedded systems, FPGA, industrial automation, RF and self-hosted software projects.",
    "skip": "Skip to content",
    "nav.projects": "Projects",
    "nav.software": "Software",
    "nav.skills": "Skills",
    "nav.about": "About",
    "nav.contact": "Contact",
    "nav.menu": "Menu",
    "nav.primary": "Primary",
    "lang.label": "Language",
    "theme.toDark": "Switch to dark theme",
    "theme.toLight": "Switch to light theme",
    "hero.role": "Electrical & Electronics Engineering Student",
    "hero.location": "İstanbul, Türkiye",
    "hero.lead": "I build complete systems where hardware meets software — microcontroller firmware, FPGA logic, analog and RF circuits, and industrial control — and I document what fails as carefully as what works.",
    "hero.cta": "View projects",
    "scope.hw": "HW projects",
    "scope.sw": "SW projects",
    "scope.repos": "Public repos",
    "projects.kicker": "01 — Engineering",
    "projects.title": "Engineering projects",
    "projects.sub": "Hardware, firmware and measurement — each project designed, built, tested and documented end to end.",
    "filter.all": "All",
    "filter.label": "Filter projects by area",
    "card.progress": "In progress",
    "card.code": "GitHub",
    "video.raw": "Input · shaky",
    "video.stable": "Output · stabilized",
    "video.label": "Demo: shaky input on the left, stabilized output on the right",
    "diagram.label": "Block diagram: STM32F407 with I²C sensors, GPS, pitot ADC and UART telemetry",
    "diagram.note": "register-level drivers · no sensor libraries",
    "software.kicker": "02 — Software & home lab",
    "software.title": "Software & home lab",
    "software.sub": "A self-hosted Raspberry Pi and Linux environment I run every day: networking, containerised services, monitoring and MQTT-based IoT. Every repository runs CI.",
    "software.all": "All repositories on GitHub",
    "more.title": "More on GitHub",
    "more.sub": "Repositories added since this page was last curated.",
    "more.updated": "Updated",
    "skills.kicker": "03 — Skills",
    "skills.title": "Skills & tools",
    "skills.sub": "What I use to design, build and measure.",
    "about.kicker": "04 — About",
    "about.title": "About me",
    "about.now": "Now",
    "about.interests": "Areas of interest",
    "contact.kicker": "05 — Contact",
    "contact.title": "Let's connect",
    "contact.sub": "Source code, reports and schematics for every project are on GitHub. For anything else, reach me on LinkedIn.",
    "contact.email": "Email",
    "contact.cv": "Download CV",
    "footer.built": "Plain HTML, CSS & JavaScript · Hosted on GitHub Pages",
    "footer.source": "Site source",
    "footer.portal": "MetehanTech portal",
    "link.report": "Report (PDF)",
    "link.presentation": "Presentation (PDF)",
    "link.schematic": "Schematics (PDF)",
    "link.fork": "OpenPLC Editor fork",
    "link.rover": "Rover (prototype 02)"
  },
  tr: {
    "meta.title": "Metehan Öztürk — Elektrik-Elektronik Mühendisliği Portfolyosu",
    "meta.description": "İstanbul'da Elektrik-Elektronik Mühendisliği öğrencisi Metehan Öztürk'ün portfolyosu: gömülü sistemler, FPGA, endüstriyel otomasyon, RF ve kendi sunucusunda çalışan yazılım projeleri.",
    "skip": "İçeriğe geç",
    "nav.projects": "Projeler",
    "nav.software": "Yazılım",
    "nav.skills": "Yetenekler",
    "nav.about": "Hakkımda",
    "nav.contact": "İletişim",
    "nav.menu": "Menü",
    "nav.primary": "Ana menü",
    "lang.label": "Dil",
    "theme.toDark": "Koyu temaya geç",
    "theme.toLight": "Açık temaya geç",
    "hero.role": "Elektrik-Elektronik Mühendisliği Öğrencisi",
    "hero.location": "İstanbul, Türkiye",
    "hero.lead": "Donanımla yazılımın buluştuğu noktada eksiksiz sistemler kuruyorum — mikrodenetleyici yazılımı, FPGA mantığı, analog ve RF devreler, endüstriyel kontrol — ve neyin başarısız olduğunu da neyin çalıştığı kadar özenle belgeliyorum.",
    "hero.cta": "Projeleri incele",
    "scope.hw": "Donanım",
    "scope.sw": "Yazılım",
    "scope.repos": "Açık repo",
    "projects.kicker": "01 — Mühendislik",
    "projects.title": "Mühendislik projeleri",
    "projects.sub": "Donanım, gömülü yazılım ve ölçüm — her proje uçtan uca tasarlandı, kuruldu, test edildi ve belgelendi.",
    "filter.all": "Tümü",
    "filter.label": "Projeleri alana göre filtrele",
    "card.progress": "Devam ediyor",
    "card.code": "GitHub",
    "video.raw": "Giriş · titreşimli",
    "video.stable": "Çıkış · stabilize",
    "video.label": "Demo: solda titreşimli giriş, sağda stabilize edilmiş çıkış",
    "diagram.label": "Blok diyagram: I²C sensörler, GPS, pitot ADC ve UART telemetrisiyle STM32F407",
    "diagram.note": "register seviyesinde sürücüler · hazır kütüphane yok",
    "software.kicker": "02 — Yazılım ve ev laboratuvarı",
    "software.title": "Yazılım ve ev laboratuvarı",
    "software.sub": "Her gün kullandığım, kendi sunucumda çalışan Raspberry Pi ve Linux ortamı: ağ, konteyner tabanlı servisler, izleme ve MQTT tabanlı IoT. Her repoda CI çalışıyor.",
    "software.all": "GitHub'daki tüm repolar",
    "more.title": "GitHub'da diğerleri",
    "more.sub": "Bu sayfa en son düzenlendikten sonra eklenen repolar.",
    "more.updated": "Güncelleme",
    "skills.kicker": "03 — Yetenekler",
    "skills.title": "Yetenekler ve araçlar",
    "skills.sub": "Tasarlamak, kurmak ve ölçmek için kullandıklarım.",
    "about.kicker": "04 — Hakkımda",
    "about.title": "Hakkımda",
    "about.now": "Şu an",
    "about.interests": "İlgi alanları",
    "contact.kicker": "05 — İletişim",
    "contact.title": "Bağlantıda kalalım",
    "contact.sub": "Tüm projelerin kaynak kodları, raporları ve şemaları GitHub'da. Diğer her şey için bana LinkedIn'den ulaşabilirsiniz.",
    "contact.email": "E-posta",
    "contact.cv": "CV'yi indir",
    "footer.built": "Sade HTML, CSS ve JavaScript · GitHub Pages'te yayında",
    "footer.source": "Site kaynak kodu",
    "footer.portal": "MetehanTech portalı",
    "link.report": "Rapor (PDF)",
    "link.presentation": "Sunum (PDF)",
    "link.schematic": "Şemalar (PDF)",
    "link.fork": "OpenPLC Editor fork'u",
    "link.rover": "Rover (prototip 02)"
  }
};
