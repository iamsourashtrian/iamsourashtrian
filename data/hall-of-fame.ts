export type HallOfFameEraId =
  | "ancient-guild-roots"
  | "devotional-literary-pioneers"
  | "modern-public-cultural-icons";

export type HallOfFameEntry = {
  id: string;
  era: HallOfFameEraId;
  name: string;
  period: string;
  contribution: string;
  image?: string;
  imageAlt?: string;
  imageSourceUrl?: string;
  imageCredit?: string;
};

export const hallOfFameEras: {
  id: HallOfFameEraId;
  title: string;
}[] = [
  { id: "ancient-guild-roots", title: "Ancient & guild roots" },
  {
    id: "devotional-literary-pioneers",
    title: "Devotional & literary pioneers",
  },
  {
    id: "modern-public-cultural-icons",
    title: "Modern public & cultural icons",
  },
];

export const hallOfFameEntries: HallOfFameEntry[] = [
  {
    id: "vatsabhatti",
    era: "ancient-guild-roots",
    name: "Vatsabhatti",
    period: "5th century CE",
    contribution:
      "Silk-weavers’ guild poet who composed the Sanskrit verses of the 473 CE Mandsaur (Dashapura) inscription under Kumaragupta I, recording the guild’s migration from Lata and Sun temple construction and repair.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/c/c6/473_CE%2C_Mandsaur_inscription_of_the_Silk_Weavers_Guild%2C_now_at_Gujri_Mahal_Gwalior%2C_Madhya_Pradesh.jpg",
    imageAlt: "The 473 CE Mandsaur silk-weavers' guild inscription",
    imageSourceUrl:
      "https://commons.wikimedia.org/wiki/File:473_CE,_Mandsaur_inscription_of_the_Silk_Weavers_Guild,_now_at_Gujri_Mahal_Gwalior,_Madhya_Pradesh.jpg",
    imageCredit: "Ms Sarah Welch · CC0",
  },
  {
    id: "sourashtra-guilds",
    era: "ancient-guild-roots",
    name: "Guild leaders, Goundans, Soulins & silk weavers",
    period: "Across centuries",
    contribution:
      "Silk-weaving guilds sustained craft, economic independence and temple patronage through southward migration; Goundans (chiefs), Soulins (elders), Voyduns (physicians) and Bhoutuls (religious leaders) guided community life and resolved disputes.",
  },
  {
    id: "venkataramana-bhagavathar",
    era: "devotional-literary-pioneers",
    name: "Venkataramana Bhagavathar",
    period: "1781–1874",
    contribution:
      "Devotional figure and direct disciple of Saint Thyagaraja who helped anchor Sourashtra spiritual and musical traditions in the south.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/0/03/Srimad_Venkataramana_Bhagavathar.jpg",
    imageAlt: "India Post stamp depicting Venkataramana Bhagavathar",
    imageSourceUrl:
      "https://commons.wikimedia.org/wiki/File:Srimad_Venkataramana_Bhagavathar.jpg",
    imageCredit: "India Post · public domain",
  },
  {
    id: "natana-gopala-nayaki-svamikal",
    era: "devotional-literary-pioneers",
    name: "Natana Gopāla Nāyaki Svāmikal",
    period: "1843–1914 · born Ramabadran",
    contribution:
      "Vaishnava poet, mystic and performer from Madurai whose work remains part of the community’s devotional and cultural legacy.",
    image:
      "https://sannidhi.net/wp-content/uploads/2023/04/Sriman_Natana_Gopala_Nayaki_Swamigal0-.png",
    imageAlt: "Sri man natana gopala nayaki swamigal",
    imageSourceUrl:
      "https://sannidhi.net/wp-content/uploads/2023/04/Sriman_Natana_Gopala_Nayaki_Swamigal0-.png",
    imageCredit: "Sriman Natana Gopala Nayaki Swamigal Samadhi Brindavanam",
  },
  {
    id: "tm-ramarai",
    era: "devotional-literary-pioneers",
    name: "T. M. Ramarai",
    period: "Active early 20th century · 1908",
    contribution:
      "Sourashtra author and script advocate whose Vachana Ramayana and other works advanced Sourashtra as a literary language.",
    image:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEjW6nYTb9C-HysOSq_kIF_36HvhrtCfJbLjo0ivSbKWuo9rSuACm9MrBxTOPF2fWzLzGTy5bPiGVbh2YfusgS5p2ns8JAqc_roVMZ5mVzq1o2F71RZZOzm_61GKAdTeBVXlBIL5IhsD3Dtj/s640/raamarao.jpg",
    imageAlt: "Portrait of T. M. Ramarai",
    imageSourceUrl:
      "https://sourashtralibrary.blogspot.com/2015/12/sourashtra-medhavi-sri-tmramarai-short.html",
    imageCredit: "Sourashtra Library",
  },
  {
    id: "sankhu-ram",
    era: "devotional-literary-pioneers",
    name: "Sankhu Ram",
    period: "1907–1976",
    contribution:
      "Sourashtra poet known for translating the Tirukkural into Sourashtra, enriching its cross-linguistic literary heritage.",
  },
  {
    id: "nmr-subbaraman",
    era: "modern-public-cultural-icons",
    name: "N. M. R. Subbaraman",
    period: "1905–1983",
    contribution:
      "Freedom fighter and Tamil politician who brought community representation into the independence movement and public administration.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/f/fe/NMR_Subbaraman_2005_stamp_of_India.jpg",
    imageAlt: "India Post stamp depicting N. M. R. Subbaraman",
    imageSourceUrl:
      "https://commons.wikimedia.org/wiki/File:NMR_Subbaraman_2005_stamp_of_India.jpg",
    imageCredit: "India Post · Government Open Data License – India",
  },
  {
    id: "mv-venkatram",
    era: "modern-public-cultural-icons",
    name: "M. V. Venkatram",
    period: "1920–2000",
    contribution:
      "Tamil writer honored with the Sahitya Akademi Award for his novel Kathukal.",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/43/MVVenkatram.jpg",
    imageAlt: "Portrait of writer M. V. Venkatram",
    imageSourceUrl: "https://commons.wikimedia.org/wiki/File:MVVenkatram.jpg",
    imageCredit: "Mr.Sarcastic · CC BY-SA 4.0",
  },
  {
    id: "tm-soundararajan",
    era: "modern-public-cultural-icons",
    name: "T. M. Soundararajan",
    period: "1924–2013",
    contribution:
      "Iconic Tamil playback singer whose voice became a landmark in South Indian music and cinema.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/3/39/TM_Soundararajan_2016_stamp_of_India.jpg",
    imageAlt: "India Post stamp depicting T. M. Soundararajan",
    imageSourceUrl:
      "https://commons.wikimedia.org/wiki/File:TM_Soundararajan_2016_stamp_of_India.jpg",
    imageCredit: "India Post · Government Open Data License – India",
  },
  {
    id: "pv-narasimha-bharathi",
    era: "modern-public-cultural-icons",
    name: "P. V. Narasimha Bharathi",
    period: "1924–1978",
    contribution: "Tamil film actor whose work helped shape early South Indian cinema.",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/9/9c/PVNarasimmabharathi.jpg",
    imageAlt: "P. V. Narasimha Bharathi in a 1948 magazine portrait",
    imageSourceUrl:
      "https://commons.wikimedia.org/wiki/File:PVNarasimmabharathi.jpg",
    imageCredit: "Pesum Padam · public domain",
  },
  {
    id: "kaka-radhakrishnan",
    era: "modern-public-cultural-icons",
    name: "Kaka Radhakrishnan",
    period: "1925–2012",
    contribution: "Tamil actor whose long career spanned stage and cinema.",
    image:
      "https://upload.wikimedia.org/wikipedia/ta/4/4d/Kaka_Rathakrishnan.jpeg",
    imageAlt: "Portrait of Kaka Radhakrishnan",
    imageSourceUrl:
      "https://ta.wikipedia.org/wiki/%E0%AE%95%E0%AE%BE%E0%AE%95%E0%AE%BE_%E0%AE%87%E0%AE%B0%E0%AE%BE%E0%AE%A4%E0%AE%BE%E0%AE%95%E0%AE%BF%E0%AE%B0%E0%AF%81%E0%AE%B7%E0%AF%8D%E0%AE%A3%E0%AE%A9%E0%AF%8D",
    imageCredit: "Tamil Wikipedia",
  },
  {
    id: "sc-krishnan",
    era: "modern-public-cultural-icons",
    name: "S. C. Krishnan",
    period: "1929–1983",
    contribution: "Tamil actor and playback singer known for his work in films and drama.",
    image: "https://upload.wikimedia.org/wikipedia/en/8/8a/S_c_krishnan.jpg",
    imageAlt: "Portrait of S. C. Krishnan",
    imageSourceUrl: "https://en.wikipedia.org/wiki/S._C._Krishnan",
    imageCredit: "Wikipedia image supplied by the user",
  },
  {
    id: "ms-sundari-bai",
    era: "modern-public-cultural-icons",
    name: "M. S. Sundari Bai",
    period: "1923–2006",
    contribution: "Tamil actress, singer and dancer remembered for her early film roles.",
    image:
      "https://static.toiimg.com/thumb/msid-105206863,imgsize-1288982,width-400,height-225,resizemode-72/105206863.jpg",
    imageAlt: "Image of M. S. Sundari Bai",
    imageSourceUrl:
      "https://static.toiimg.com/thumb/msid-105206863,imgsize-1288982,width-400,height-225,resizemode-72/105206863.jpg",
    imageCredit: "Times of India",
  },
];
