// The canonical seed: one file per sample venture in /seed/ventures/ (Prototype Brief v1.3, section 7 and X1).
// Pharma Cold Chain Record is the deepest record; the original prototype's other ventures are records of their own. Assembled here,
// validated against seed/schema.ts on load and in the tests.
import pharma_cold_chain from "./ventures/pharma_cold_chain.json";
import haulvine from "./ventures/haulvine.json";
import approqa from "./ventures/approqa.json";
import harfora from "./ventures/harfora.json";
import routanza from "./ventures/routanza.json";
import crunavi_foods from "./ventures/crunavi_foods.json";

export const raw = { ...pharma_cold_chain, sample_ventures: [haulvine, approqa, harfora, routanza, crunavi_foods] };
export default raw;
