import type DCU_1 from "./DCU.js";
import type Raspberry_1 from "./Raspberry.js";
import type Tableau_1 from "./Tableau.js";
interface Banc {
    id?: number;
    name?: string;
    isOnline?: boolean;
    raspberry?: Raspberry_1;
    dcu?: DCU_1;
    tableaux?: Array<Tableau_1 | undefined>;
}
export default Banc;
