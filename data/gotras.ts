const gotraGroups = [
  {
    name: "Sounaga Ghanam",
    names: ["Sounaga", "Hotra"],
  },
  {
    name: "Agastya Ghanam",
    names: ["Agastya", "Idhmvaaha"],
  },
  {
    name: "Vishwamitra Ghanam",
    names: [
      "Vishwamitra",
      "Saaliga",
      "Junhu",
      "Mandabala",
      "Kaalava",
      "Sumantha",
      "Kousiga",
    ],
  },
  {
    name: "Vashishta Ghanam",
    names: [
      "Vashishta",
      "Goundilya",
      "Sakthi",
      "Parasara",
      "Vyas",
      "Upamanyu",
      "Bhaageratha",
      "Pippala",
    ],
  },
  {
    name: "Aathreya Ghanam",
    names: [
      "Aathreya",
      "Madanga",
      "Kupitha",
      "Goumantha",
      "Aruni",
      "Uthanga",
      "Medhadhi",
    ],
  },
  {
    name: "Mareesi Ghanam",
    names: [
      "Mareesi",
      "Kasyaba",
      "Dhadeecha",
      "Dhevala",
      "Assetha",
      "Soubari",
      "Vaisampayana",
      "Saandilya",
      "Kavasa",
      "Dhurvasa",
      "Mounjayana",
    ],
  },
  {
    name: "Angeerasa Ghanam",
    names: [
      "Angeerasa",
      "Moudhgalya",
      "Gouthsa",
      "Gouthama",
      "Kaarkeya",
      "Kanva",
      "Bhaaradvaaja",
      "Vaamadeva",
      "Sarabanga",
      "Haritha",
      "Pramathi",
      "Usena",
    ],
  },
  {
    name: "Bhaargava Ghanam",
    names: [
      "Bhaargava",
      "Chyavana",
      "Ushneesha",
      "Ourva",
      "Jamadagini",
      "Mythreya",
      "Vaathsaayana",
      "Mandavya",
      "Jabali",
      "Markendaya",
      "Sri Vatsa",
      "Vatsa",
      "Valmiki",
      "Bailava",
      "Jaimuni",
    ],
  },
] as const;

export const gotras = gotraGroups.flatMap((group) =>
  group.names.map((name) => ({
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name,
    ghanam: group.name,
  })),
);

export type Gotra = (typeof gotras)[number];
