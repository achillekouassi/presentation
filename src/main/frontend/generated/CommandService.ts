import { EndpointRequestInit as EndpointRequestInit_1 } from "@vaadin/hilla-frontend";
import client_1 from "./connect-client.default.js";
import type Command_1 from "./labo/backend/entities/Command.js";
async function sendCommandToCounter_1(counterId: number | undefined, action: string | undefined, init?: EndpointRequestInit_1): Promise<Command_1 | undefined> { return client_1.call("CommandService", "sendCommandToCounter", { counterId, action }, init); }
async function sendCommandToCounters_1(counterIds: Array<number | undefined> | undefined, action: string | undefined, init?: EndpointRequestInit_1): Promise<Array<Command_1 | undefined> | undefined> { return client_1.call("CommandService", "sendCommandToCounters", { counterIds, action }, init); }
export { sendCommandToCounter_1 as sendCommandToCounter, sendCommandToCounters_1 as sendCommandToCounters };
