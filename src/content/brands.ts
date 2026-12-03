/**
 * Brand strip: the two brands AIR LIFE sells now. Mitsubishi Electric (they are an approved
 * point of sale, "Pikë shitje e aprovuar") and Hisense. Model series are the ones named in their
 * own posts. `logo` stays null until official logo files are supplied; we never redraw a
 * manufacturer's logo, so names are set in type.
 */
export const brands: { name: string; models: string[]; logo: string | null }[] = [
  { name: "Mitsubishi Electric", models: ["Kirigamine MSZ-LN", "MSZ-EF", "MSZ-AY", "MFZ-KT", "MXZ multi split"], logo: null },
  { name: "Hisense", models: ["Split", "Multi split", "VRF"], logo: null },
];
