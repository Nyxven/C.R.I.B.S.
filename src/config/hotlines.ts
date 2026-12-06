// Support hotlines on the Hotlines page. Numbers come from the CRIBS research team (December 2026).
// `tel` is the dialable form (+63...), `display` is how it is written on screen.
export type HotlineNumber = { display: string; tel: string; label?: string };
export type Hotline = { id: string; name: string; about: string; numbers: HotlineNumber[]; email?: string };

export const HOTLINES: readonly Hotline[] = [
  {
    id: "asp",
    name: "Autism Society Philippines",
    about: "hotlines.asp",
    numbers: [{ display: "(+632) 7903 5496", tel: "+63279035496" }],
    email: "autismphils@gmail.com",
  },
  {
    id: "dswd",
    name: "Department of Social Welfare and Development (DSWD)",
    about: "hotlines.dswd",
    numbers: [
      { display: "0917 110 5686", tel: "+639171105686", label: "Globe" },
      { display: "0917 827 2543", tel: "+639178272543", label: "Globe" },
      { display: "0919 911 6200", tel: "+639199116200", label: "Smart" },
    ],
  },
  {
    id: "card",
    name: "Center for Autism and Related Disorders (CARD), Philippines",
    about: "hotlines.card",
    numbers: [{ display: "0906 354 8979", tel: "+639063548979" }],
  },
];
