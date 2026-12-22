// Product reels on YouTube (vertical Shorts, about 23 seconds, in the Heili reel look).
// An entry shows on the site only once its YouTube id is filled in.

export type ProductReel = { key: string; id: string; title: string; poster: string; product: string };

const R = (product: string, title: string): ProductReel => ({ key: product, id: "", title, poster: `/videos/products/${product}.jpg`, product });

export const PRODUCT_REELS: ProductReel[] = [
  R("distil", "Distil: complex proposals, assembled from verified parts"),
  R("vantage", "Vantage: every answer, with the page it came from"),
  R("meridian", "Meridian: one system, from enquiry to dispatch"),
  R("sunscout", "Sunscout: find the rooftops worth a proposal"),
  R("cadence", "Cadence: know where every order is"),
  R("assay", "Assay: every batch on record, every COA from the data"),
  R("steward", "Steward: look after every machine you have sold"),
  R("compass", "Compass: know which projects are slipping"),
  R("relay", "Relay: let your dealers order without calling"),
  R("rapport", "Rapport: no enquiry left waiting"),
];

export const liveProductReels = () => PRODUCT_REELS.filter((r) => r.id);
export const productReel = (product: string) => liveProductReels().find((r) => r.product === product);
