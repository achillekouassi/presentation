import { _getPropertyModel as _getPropertyModel_1, BooleanModel as BooleanModel_1, makeObjectEmptyValueCreator as makeObjectEmptyValueCreator_1, NotNull as NotNull_1, NumberModel as NumberModel_1, ObjectModel as ObjectModel_1, StringModel as StringModel_1 } from "@vaadin/hilla-lit-form";
import type Raspberry_1 from "./Raspberry.js";
class RaspberryModel<T extends Raspberry_1 = Raspberry_1> extends ObjectModel_1<T> {
    static override createEmptyValue = makeObjectEmptyValueCreator_1(RaspberryModel);
    get id(): NumberModel_1 {
        return this[_getPropertyModel_1]("id", (parent, key) => new NumberModel_1(parent, key, true, { meta: { annotations: [{ name: "jakarta.persistence.Id" }], javaType: "java.lang.Long" } }));
    }
    get name(): StringModel_1 {
        return this[_getPropertyModel_1]("name", (parent, key) => new StringModel_1(parent, key, true, { validators: [new NotNull_1()], meta: { javaType: "java.lang.String" } }));
    }
    get isOnline(): BooleanModel_1 {
        return this[_getPropertyModel_1]("isOnline", (parent, key) => new BooleanModel_1(parent, key, true, { validators: [new NotNull_1()], meta: { javaType: "java.lang.Boolean" } }));
    }
}
export default RaspberryModel;
