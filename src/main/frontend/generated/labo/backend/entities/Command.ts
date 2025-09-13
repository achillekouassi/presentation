import type Counter_1 from "./Counter.js";
interface Command {
    id?: number;
    action?: string;
    timestamp?: string;
    counter?: Counter_1;
}
export default Command;
