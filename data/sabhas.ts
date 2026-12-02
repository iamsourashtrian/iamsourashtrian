export type SabhaKeyPerson = {
  name: string;
  phone?: string;
  email?: string;
  publicContactApproved: boolean;
};

export type Sabha = {
  id: string;
  isSample?: boolean;
  name: string;
  country: string;
  stateOrRegion: string;
  city: string;
  generalPhone?: string;
  generalEmail?: string;
  keyPerson?: SabhaKeyPerson;
};

export const sabhas: Sabha[] = [
  {
    id: "sample-sabha-one",
    isSample: true,
    name: "Sample Sourashtra Sabha",
    country: "Sample country",
    stateOrRegion: "Sample region",
    city: "Sample city",
  },
  {
    id: "sample-sabha-two",
    isSample: true,
    name: "Example Community Sabha",
    country: "Example country",
    stateOrRegion: "Example region",
    city: "Example city",
  },
];
