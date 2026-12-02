export type Choultry = {
  id: string;
  isSample?: boolean;
  name: string;
  address: string;
  pinCode: string;
  landmark: string;
};

export const choultries: Choultry[] = [
  {
    id: "sample-choultry-one",
    isSample: true,
    name: "Sample Community Choultry",
    address: "Example Street, Sample Town",
    pinCode: "000000",
    landmark: "Sample landmark",
  },
  {
    id: "sample-choultry-two",
    isSample: true,
    name: "Example Community Hall",
    address: "Placeholder Road, Example District",
    pinCode: "000000",
    landmark: "Near the sample bus stand",
  },
];
