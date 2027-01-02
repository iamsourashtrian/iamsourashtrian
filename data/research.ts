export const researchCategories = ["Linguistic", "History", "Culture"] as const;

export type ResearchCategory = (typeof researchCategories)[number];

export type ResearchResource = {
  label: string;
  href: string;
  type: "pdf" | "article" | "catalog" | "dataset";
};

export type ResearchItem = {
  id: string;
  titles: string[];
  author: string;
  year: string;
  category: ResearchCategory;
  focus: string;
  overview: string;
  resources: ResearchResource[];
};

const librarySearch = (query: string) =>
  `https://search.worldcat.org/search?q=${encodeURIComponent(query)}`;

export const researchItems: ResearchItem[] = [
  {
    id: "randle-saurashtra",
    titles: [
      "The Saurashtrans of South India",
      "An Indo-Aryan Language of South India—Saurashtra Bhasha",
    ],
    author: "Dr. H. N. Randle",
    year: "1943–1946",
    category: "Linguistic",
    focus: "Linguistics, philology, and community history",
    overview:
      "Published in the Journal of the Royal Asiatic Society and the Bulletin of the School of Oriental and African Studies (BSOAS), Randle's research established Saurashtra Bhasha as an Indo-Aryan language with historical ties to western India, including Gujarati and Western Indo-Aryan, shaped by centuries of contact with Dravidian languages in South India.",
    resources: [
      {
        label: "1944 JRAS article",
        href: "https://doi.org/10.1017/S0035869X00099020",
        type: "article",
      },
      {
        label: "1943 BSOAS article",
        href: "https://doi.org/10.1017/S0041977X00071238",
        type: "article",
      },
      {
        label: "1944 BSOAS, Part II",
        href: "https://doi.org/10.1017/S0041977X00072505",
        type: "article",
      },
      {
        label: "Related 1949 scan (PDF)",
        href: "https://archive.org/download/the-saurashtrans-of-south-india-by-h.-n.-randle-london/The%20Saurashtrans%20%20of%20south%20India%20by%20H.N.Randle%20-%20LONDON.pdf",
        type: "pdf",
      },
    ],
  },
  {
    id: "grierson-linguistic-survey",
    titles: ["Linguistic Survey of India (Volume IX)"],
    author: "Sir George Abraham Grierson",
    year: "Volume IX",
    category: "Linguistic",
    focus: "Historical and comparative Indo-Aryan linguistics",
    overview:
      "Maps the evolution of Old Indo-Aryan (Sanskrit) into Middle Indo-Aryan Prākṛts, including Śauraseni Prākṛt, and modern Indo-Aryan dialects. It situates Saurashtra/Saurashtri within the broader Indo-Aryan classification and notes Dravidian contact influences.",
    resources: [
      {
        label: "Download Volume IX (PDF)",
        href: "https://archive.org/download/in.ernet.dli.2015.382555/2015.382555.Linguistic-Survey.pdf",
        type: "pdf",
      },
    ],
  },
  {
    id: "saunders-language-and-literature",
    titles: [
      "Oral Literature of Saurashtrans",
      "The Language of the Saurashtrans in Tirupati",
      "A Saurashtra-English Dictionary",
    ],
    author: "A. J. Saunders",
    year: "1979 · 1983 · 1990",
    category: "Linguistic",
    focus: "Lexicography, oral traditions, and dialectal variation",
    overview:
      "Documents spoken and oral literature traditions, regional speech variations across settlement centers such as Tamil Nadu and Tirupati, and lexical mappings between Saurashtra and English.",
    resources: [
      {
        label: "Search library catalogs",
        href: librarySearch(
          "A J Saunders Saurashtra Oral Literature Tirupati English Dictionary",
        ),
        type: "catalog",
      },
    ],
  },
  {
    id: "sethuraman-history",
    titles: [
      "Tamilnattil Sourashtirar, Muzhu Varalaru (A Complete History of Sourashtrians in Tamil Nadu)",
    ],
    author: "K. R. Sethuraman",
    year: "1977",
    category: "History",
    focus: "History, migration, and social standing",
    overview:
      "Examines the history of the Saurashtra community (Patnūlkarar) in Tamil Nadu, including royal patronage and their integration into South Indian towns such as Madurai.",
    resources: [
      {
        label: "Search library catalogs",
        href: librarySearch(
          "K R Sethuraman Tamilnattil Sourashtirar Muzhu Varalaru",
        ),
        type: "catalog",
      },
    ],
  },
  {
    id: "sourashtra-literary-societies-history",
    titles: ["A History of the Sourashtras in Southern India"],
    author: "Sourashtra Literary Societies of Madura and Madras",
    year: "1891",
    category: "History",
    focus: "Early community history and literary documentation",
    overview:
      "An early historical compilation by community literary societies in Madurai and Madras, under T. M. Ramaswamaiyo and K. V. Subbaiyo, documenting the origins, migrations, and traditions of Sourashtrians in southern India.",
    resources: [
      {
        label: "Download available 1948 reprint (PDF)",
        href: "https://archive.org/download/a-history-of-the-sourashtras-in-southern-india-by-the-sourashtra-literary-societ/A%20History%20of%20the%20Sourashtras%20in%20Southern%20India%20by%20the%20sourashtra%20literary%20societies%20of%20madura%20and%20madras.pdf",
        type: "pdf",
      },
    ],
  },
  {
    id: "krishnamoorthy-migrant-weavers",
    titles: ["The Migrant Silk Weavers of Tamil Nadu—A Study"],
    author: "C. S. Krishnamoorthy",
    year: "2014",
    category: "History",
    focus: "Migration, weaving heritage, and socio-economic history",
    overview:
      "Explores the migration and silk-weaving heritage of the community in Tamil Nadu.",
    resources: [
      {
        label: "Search library catalogs",
        href: librarySearch(
          "C S Krishnamoorthy The Migrant Silk Weavers of Tamil Nadu A Study 2014",
        ),
        type: "catalog",
      },
    ],
  },
  {
    id: "sapovadia-saurashtra-overview",
    titles: ["Saurashtra: A Language, Region, Culture & Community"],
    author: "Dr. Vrajlal K. Sapovadia",
    year: "2012",
    category: "Culture",
    focus:
      "A comparative overview of the Saurashtra region in Gujarat and the Sourashtrian community and language in South India",
    overview:
      "Compiles historical, cultural, and linguistic references comparing the western Indian Saurashtra region with the diaspora community in southern India.",
    resources: [
      {
        label: "Search library catalogs",
        href: librarySearch(
          "Vrajlal K Sapovadia Saurashtra Language Region Culture Community",
        ),
        type: "catalog",
      },
    ],
  },
  {
    id: "veeramani-jaganathan-dataset",
    titles: ["Saurashtra: An Indo-Aryan Language Dataset"],
    author: "Karthika Veeramani and Suresh Jaganathan",
    year: "2026",
    category: "Linguistic",
    focus:
      "Computational linguistics, multiscript documentation, and cultural preservation",
    overview:
      "Introduces a multimodal text-and-speech dataset with multiscript representation in Saurashtra script, Devanagari, and Roman transliteration, alongside bilingual lexical pairs to support language technology and preservation for this low-resource Indo-Aryan language.",
    resources: [
      {
        label: "Open-access article",
        href: "https://doi.org/10.1016/j.dib.2026.112680",
        type: "article",
      },
      {
        label: "Open dataset files",
        href: "https://data.mendeley.com/datasets/4c6v8zvcdm/4",
        type: "dataset",
      },
    ],
  },
];
