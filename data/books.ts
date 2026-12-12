export type BookCategory =
  | "Language learning"
  | "Dictionaries"
  | "Stories & literature"
  | "History & community"
  | "Faith & traditions";

export type LibraryBook = {
  title: string;
  description: string;
  category: BookCategory;
  identifier: string;
  fileName: string;
};

export const bookCategories: BookCategory[] = [
  "Language learning",
  "Dictionaries",
  "Stories & literature",
  "History & community",
  "Faith & traditions",
];

export const libraryBooks: LibraryBook[] = [
  {
    title: "Sourashtra Alphabets Practice Note Book",
    description:
      "A hands-on introduction to Sourashtra vowels, consonants, combined letters, and numbers.",
    category: "Language learning",
    identifier: "SourashtraAlphabetsPracticeNoteBook",
    fileName: "SourashtraAlphabetsPracticeNoteBook.pdf",
  },
  {
    title: "Sourashtra Primer 1876",
    description:
      "An early primer that offers a glimpse into how Sourashtra was taught in the 19th century.",
    category: "Language learning",
    identifier: "sourashtra-primer-1876",
    fileName: "Sourashtra Primer 1876.pdf",
  },
  {
    title: "Sourashtra First Book 1903",
    description:
      "A historic language textbook from 1903, useful for learners and anyone exploring older teaching materials.",
    category: "Language learning",
    identifier: "sourashtra-first-book-1903",
    fileName: "Sourashtra first book 1903.pdf",
  },
  {
    title: "Saurashtra Second Book 1903",
    description:
      "A companion textbook that continues the early 20th-century Sourashtra learning sequence.",
    category: "Language learning",
    identifier: "saurashtra-second-book-1903",
    fileName: "Saurashtra Second Book 1903.pdf",
  },
  {
    title: "Learning Saurashtram Part 01",
    description:
      "The first part of a Sourashtra learning series for readers ready to study the language step by step.",
    category: "Language learning",
    identifier: "LearningSaurashtramPart01",
    fileName: "Learning Saurashtram Part - 01.pdf",
  },
  {
    title: "Saurashtra Grammar",
    description:
      "A 1905 grammar primer introducing the structure and rules of the Sourashtra language.",
    category: "Language learning",
    identifier: "sourashtra-grammar-1905",
    fileName: "Sourashtra Grammar 1905.pdf",
  },
  {
    title: "Saurashtra Sulukiriya Vallari",
    description:
      "A grammar reference focused on Sourashtra word roots and language structure.",
    category: "Language learning",
    identifier: "saurashtra-sulukiriya-vallari",
    fileName: "Saurashtra Sulu kriya vallari.pdf",
  },
  {
    title: "Sourashtra Nandi Nighantu",
    description:
      "A Sourashtra dictionary compiled by T. M. Ramarai for readers looking up words and meanings.",
    category: "Dictionaries",
    identifier: "sourashtra-nandi-nighantu",
    fileName: "Sourashtra Nandi nighantu.pdf",
  },
  {
    title: "Sahasra Pada Saurashtra Ghadiri",
    description:
      "A Sourashtra–Tamil dictionary described as a collection of around one thousand words.",
    category: "Dictionaries",
    identifier: "sahasra-pada-saurashtra-ghadiri",
    fileName: "sahasra pada saurashtra ghadiri.pdf",
  },
  {
    title: "Gothru Gheru Naavu Dictionary",
    description:
      "A reference for Sourashtra gotra and family names, useful when exploring family heritage.",
    category: "Dictionaries",
    identifier: "gothru-gheru-naavu-dictionary",
    fileName: "Gothru gheru naavu Dictionary.pdf",
  },
  {
    title: "Chathurbhashaa Vallari 1945",
    description:
      "A four-language word resource connecting Sanskrit, Sourashtra, Telugu, and Tamil.",
    category: "Dictionaries",
    identifier: "chathurbhashaavallari1945",
    fileName: "Chathurbhashaa vallari 1945.pdf",
  },
  {
    title: "Saurashtra Bhasha Vallari",
    description:
      "A collection celebrating Sourashtra language and literature, preserved as a scanned volume.",
    category: "Stories & literature",
    identifier: "saurashtra-bhasha-vallari",
    fileName: "Saurashtra Bhasha vallari.pdf",
  },
  {
    title: "Kiiskin Nakkur Kheni",
    description:
      "A Sourashtra retelling of the monkey and crocodile tale—an accessible story for family reading.",
    category: "Stories & literature",
    identifier: "kiiskin-nakkur-kheni",
    fileName: "kiiskin nakkur kheni.pdf",
  },
  {
    title: "Ajji Sange Kheni Kheto (Saurashtram)",
    description:
      "A Sourashtra story collection presented as a way to enjoy and share community storytelling.",
    category: "Stories & literature",
    identifier: "AjjiSangeKheniKhetoSaurashtram",
    fileName: "ajji Sange kheni kheto (Saurashtram).pdf",
  },
  {
    title: "Pancha Tantra Kheni",
    description:
      "Panchatantra stories in Sourashtra, bringing familiar fables into the community language.",
    category: "Stories & literature",
    identifier: "pancha-tantra-kheni",
    fileName: "pancha tantra kheni.pdf",
  },
  {
    title: "Bala Ramayanam Saurashtram",
    description:
      "A child-oriented Ramayana edition in Sourashtra, suitable for reading and language practice.",
    category: "Stories & literature",
    identifier: "bala-ramayanam-saurashtram",
    fileName: "Bala ramayanam _Saurashtram.pdf",
  },
  {
    title: "Saurashtra Thirukkural",
    description:
      "A Sourashtra-language edition of Thirukkural, connecting a classic text with language learning.",
    category: "Stories & literature",
    identifier: "saurashtra-thirukkural",
    fileName: "Saurashtra Thirukkural.pdf",
  },
  {
    title: "A History Of The Sourashtras In Southern India",
    description:
      "A historical account of Sourashtrian life in southern India, preserved for readers and researchers.",
    category: "History & community",
    identifier: "a-history-of-the-sourashtras-in-southern-india",
    fileName: "A history of the Sourashtras in southern India.pdf",
  },
  {
    title: "Short History Of The Sourashtras Of Southern India",
    description:
      "A concise historical resource about Sourashtrians in South India.",
    category: "History & community",
    identifier: "short-history-of-the-sourashtras-of-southern-india",
    fileName: "Short History of The Sourashtras of Southern India.pdf",
  },
  {
    title: "Namadu Samugattin Puurvigam",
    description:
      "A community-history work that invites readers to explore questions about Sourashtra origins.",
    category: "History & community",
    identifier: "namadu-samugattin-puurvigam",
    fileName: "Namadu samugattin puurvigam.pdf",
  },
  {
    title: "Saurashtra Brahmana Conference 1897–1900",
    description:
      "A record of community conferences held across Kumbakonam, Madurai, Salem, and Uraiyur.",
    category: "History & community",
    identifier: "saurashtra-brahmana-conference-1897-1898-1899-1900",
    fileName: "Saurashtra Brahmana Conference 1897,1898,1899,1900.pdf",
  },
  {
    title: "Pooja Vidhi",
    description:
      "A Sourashtra-language guide to pooja practices, preserved in a Tamil-script scan.",
    category: "Faith & traditions",
    identifier: "pooja-vidhi",
    fileName: "Pooja vidhi.pdf",
  },
  {
    title: "Varalakshmi Pujaa Kheni",
    description:
      "A Sourashtra-language story or text connected with Varalakshmi puja, in Tamil script.",
    category: "Faith & traditions",
    identifier: "varalakshmi-pujaa-kheni",
    fileName: "varalakshmi pujaa kheni.pdf",
  },
  {
    title: "Saurashtra Nelungu Sobhana Keerthanai",
    description:
      "Sourashtra songs associated with the nalangu and sobhana tradition, preserved as a manuscript scan.",
    category: "Faith & traditions",
    identifier: "saurashtra-nelungu-sobhana-keerthanai",
    fileName: "Saurashtra nelungu sobhana keerthanai.pdf",
  },
];
