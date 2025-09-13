import { _getPropertyModel as _getPropertyModel_1, makeObjectEmptyValueCreator as makeObjectEmptyValueCreator_1, NotNull as NotNull_1, NumberModel as NumberModel_1, ObjectModel as ObjectModel_1, StringModel as StringModel_1 } from "@vaadin/hilla-lit-form";
import type Command_1 from "./Command.js";
import CounterModel_1 from "./CounterModel.js";
class CommandModel<T extends Command_1 = Command_1> extends ObjectModel_1<T> {
    static override createEmptyValue = makeObjectEmptyValueCreator_1(CommandModel);
    get id(): NumberModel_1 {
        return this[_getPropertyModel_1]("id", (parent, key) => new NumberModel_1(parent, key, true, { meta: { annotations: [{ name: "jakarta.persistence.Id" }], javaType: "java.lang.Long" } }));
    }
    get action(): StringModel_1 {
        return this[_getPropertyModel_1]("action", (parent, key) => new StringModel_1(parent, key, true, { validators: [new NotNull_1()], meta: { javaType: "java.lang.String" } }));
    }
    get timestamp(): StringModel_1 {
        return this[_getPropertyModel_1]("timestamp", (parent, key) => new StringModel_1(parent, key, true, { validators: [new NotNull_1()], meta: { javaType: "java.time.LocalDateTime" } }));
    }
    get counter(): CounterModel_1 {
        return this[_getPropertyModel_1]("counter", (parent, key) => new CounterModel_1(parent, key, true, { meta: { annotations: [{ name: "jakarta.persistence.ManyToOne" }] } }));
    }
}
export default CommandModel;
