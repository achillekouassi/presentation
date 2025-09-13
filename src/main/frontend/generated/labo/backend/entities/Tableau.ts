import type Banc_1 from "./Banc.js";
import type Counter_1 from "./Counter.js";
interface Tableau {
    id?: number;
    name?: string;
    banc?: Banc_1;
    counters?: Array<Counter_1 | undefined>;
}
export default Tableau;
