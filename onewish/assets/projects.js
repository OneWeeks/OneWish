/* Data project untuk halaman case study.
   Tambah project baru = tambah satu objek di array PROJECTS.
   Field yang kosong/tidak ada otomatis disembunyikan di halaman. */

export const PROJECTS = [
  {
    slug: "laporwarga",
    title: "LaporWarga",
    category: "Website Design & Development",
    year: "2026",
    summary:
      "A civic environmental reporting platform empowering Indonesian communities to document, verify, and monitor local ecological issues in real time.",
    client: "LaporWarga Civic Initiative",
    deliverables: "Product UI, Design System, Web App",
    liveUrl: "", // isi dengan URL live site; kosong = tombol scroll ke Next Project
    cover: "https://lh3.googleusercontent.com/aida/ALJJyrChn396GL2x4-fpIpd04L1KZBDKRWr2DyFBPjcmAY5drJWjCetdS2Iq__mscif1fNZ0w-KVKrA5Q-5_RuPYPKrrEvGmKSpzmyeFPs56FcZjzQSNjZI26KZAL95Db0latVfTfMbMocAy3aSaF19NjGWwlGfPGuxdB7liE5LFVw_-8x2VTNp5_Q5QKA-fjHWCTF7qpgdUa76fnGg8PCVtPhD2KeuvqWmHaK9N1g3dHjVGrKz3cEX4OrYtwX0bMg",
    coverAlt: "LaporWarga environmental monitoring web dashboard mockup",
    thumb: "https://lh3.googleusercontent.com/aida/ALJJyrChn396GL2x4-fpIpd04L1KZBDKRWr2DyFBPjcmAY5drJWjCetdS2Iq__mscif1fNZ0w-KVKrA5Q-5_RuPYPKrrEvGmKSpzmyeFPs56FcZjzQSNjZI26KZAL95Db0latVfTfMbMocAy3aSaF19NjGWwlGfPGuxdB7liE5LFVw_-8x2VTNp5_Q5QKA-fjHWCTF7qpgdUa76fnGg8PCVtPhD2KeuvqWmHaK9N1g3dHjVGrKz3cEX4OrYtwX0bMg",
    overview: {
      heading: "Turning civic observation into action.",
      lead:
        "Environmental reporting across dense neighborhoods often stalls due to fragmented forms, unclear status tracking, and poor mobile legibility outdoors.",
      body:
        "We designed a calm, high-contrast interface that reduces report submission to three deliberate steps—geo-tagged photo capture, severity tagging, and transparent municipal status timelines.",
    },
    metrics: [
      { value: 68, suffix: "%", decimals: 0, label: "Faster Triage" },
      { value: 42, suffix: "", decimals: 0, label: "Municipalities" },
      { value: 4.9, suffix: "", decimals: 1, label: "Field Usability" },
    ],
    gallery: {
      flowImage: "https://lh3.googleusercontent.com/aida/ALJJyrB9oiudbTJ7IFmMEwZQJDflHIMilM6dEeI6CQYtqdRa1wokWj8GNHrkOPYBFAzRbMLkSl3o8SzCZTr6Kz_tzmnodPeMNj8mOpNOBPBRgR8_3rWHk_mGLoRnakLS4cGKhhSmfskN4x3mET0NQdmVVo-wUSfb1gwH5f-gBt5fR1TicjOLX1h4Ped10g_Pae49qDvAIv3Cu_lP6STR9PU-FXFPdbPUD3x_UsTz8iPjc25RMi8f2FbcYV8owVsTyge-Zgw",
      flowAlt: "LaporWarga mobile field reporting interface",
      flowLabel: "03 / FIELD REPORTING FLOW",
      flowCaption: "Three-step mobile submission built for low-bandwidth field conditions.",
      systemImage: "https://lh3.googleusercontent.com/aida/ALJJyrCyosZRCFt0KKzvQqOXCCiYhPc9GL2_-pqcpZ4l7lRP25fmCfDKJO6e6WdBz9qjAsHMihO9L-t_CYS5QEvaU8B-2iOs45tkCh3lJFz1DHC4c6Zr-HtavEeKcAVAj7LqoZ6jtcGRZ2WoxvZ2McdStFWfUTWBMta9tKZL2JclgF02d-P0JCoLxw5HnvDgI1Z-UvFMREBcK9CgDkMy0rwgTswaEbqnWywMkvwnqzyjkscOV3JSM8yPyrCGDMYT8cshvw",
      systemAlt: "LaporWarga modular design system and telemetry architecture",
      systemLabel: "04 / SYSTEM ARCHITECTURE",
      systemHeading: "Modular telemetry built for clarity.",
      systemBody:
        "A strict monochromatic grid keeps complex environmental metrics scannable, reserving vivid violet alerts solely for urgent ecological thresholds.",
    },
  },
  {
    slug: "oneweeks",
    title: "OneWeeks",
    category: "Branding & UI/UX Design",
    year: "2025",
    summary: "A creative photography and digital identity project.",
    cover: "https://lh3.googleusercontent.com/aida/ALJJyrClMJU3z5hjzWkmZFtHeit5AVrJSxjWBqb02qZ9LNDc6g8yuDZ6AJR8TR1cxyInWIcfiwEbFzpjJBvEfiClZWXmdINSHcc2x0z5L1buLnci3UqoVH-XAaJQdCAf3V4vBjhY6Amgy_f9-KBWwpW4eFKRtoCtY7wt9s8LcvI5Iv8Sa09ZosShwn0J_hJE86I2rRQlBnrNB_2Y0ZJ5puh35PN7dgEy5xrHoyDkUT7ytOd-5WrJluz49jafOQ",
    coverAlt: "OneWeeks minimalist visual identity and website presentation",
    thumb: "https://lh3.googleusercontent.com/aida/ALJJyrClMJU3z5hjzWkmZFtHeit5AVrJSxjWBqb02qZ9LNDc6g8yuDZ6AJR8TR1cxyInWIcfiwEbFzpjJBvEfiClZWXmdINSHcc2x0z5L1buLnci3UqoVH-XAaJQdCAf3V4vBjhY6Amgy_f9-KBWwpW4eFKRtoCtY7wt9s8LcvI5Iv8Sa09ZosShwn0J_hJE86I2rRQlBnrNB_2Y0ZJ5puh35PN7dgEy5xrHoyDkUT7ytOd-5WrJluz49jafOQ",
  },
  {
    slug: "speakup",
    title: "SpeakUp",
    category: "Product Design & UI/UX",
    year: "2025",
    summary:
      "A digital learning platform designed to help people improve their public speaking skills.",
    cover: "https://lh3.googleusercontent.com/aida/ALJJyrDDNa2EWJzO9nQy0GyGQkCvIRmyFEMvW-3OpL1v62crBcU0hEBKkHQMZxPkOUA38np0DK3-9cTEVfBYiNCJu48B4mesh3mWBNifrRzAKHUUyz6flIs2-t-If6puVKaHQyXxVQS4hn8zgYpydYYB9CItpi-G1Q9ClU21qCEW0iI_SXUksoWgIr_m_0TrashxgKCaaKy6cZ2jfLEzHP2xWlkI-c1flOAMmKqtsRnDVOl-qB_y5c4furINxg",
    coverAlt: "SpeakUp modern application interface mockups",
    thumb: "https://lh3.googleusercontent.com/aida/ALJJyrDDNa2EWJzO9nQy0GyGQkCvIRmyFEMvW-3OpL1v62crBcU0hEBKkHQMZxPkOUA38np0DK3-9cTEVfBYiNCJu48B4mesh3mWBNifrRzAKHUUyz6flIs2-t-If6puVKaHQyXxVQS4hn8zgYpydYYB9CItpi-G1Q9ClU21qCEW0iI_SXUksoWgIr_m_0TrashxgKCaaKy6cZ2jfLEzHP2xWlkI-c1flOAMmKqtsRnDVOl-qB_y5c4furINxg",
  },
  {
    slug: "ubbalitrans",
    title: "UBBalitrans",
    category: "Website Design",
    year: "2024",
    summary: "A modern digital presence for a Bali-based transportation service.",
    cover: "https://lh3.googleusercontent.com/aida/ALJJyrA3J75vNjMoXvsw3McHQwKgnduQriA8gH-fVj_JS1euPH_51jeueVWAKDXbU10DcB5Unkkx5MgX1pkpX3XYyG2O6N0eI3FCmEIdO2qCWh1EM5SCS504o-n6CNDTOdAOgoaWoQ0LvE5mmlr1EBS0X3HqjOCrvwd_wYMcuKWvyCAlMT1gfNQvFCcM89VkrrhJZACuK6X1BWypfNKsFG-IZmOT1Zqi4IyGPKaMHPrVuXPo0xZHjsMeUf5cnbV7mTc",
    coverAlt: "UBBalitrans premium travel website mockup",
    thumb: "https://lh3.googleusercontent.com/aida/ALJJyrA3J75vNjMoXvsw3McHQwKgnduQriA8gH-fVj_JS1euPH_51jeueVWAKDXbU10DcB5Unkkx5MgX1pkpX3XYyG2O6N0eI3FCmEIdO2qCWh1EM5SCS504o-n6CNDTOdAOgoaWoQ0LvE5mmlr1EBS0X3HqjOCrvwd_wYMcuKWvyCAlMT1gfNQvFCcM89VkrrhJZACuK6X1BWypfNKsFG-IZmOT1Zqi4IyGPKaMHPrVuXPo0xZHjsMeUf5cnbV7mTc",
  },
];
