import { _getPropertyModel as _getPropertyModel_1, BooleanModel as BooleanModel_1, makeObjectEmptyValueCreator as makeObjectEmptyValueCreator_1, NotNull as NotNull_1, NumberModel as NumberModel_1, ObjectModel as ObjectModel_1, StringModel as StringModel_1 } from "@vaadin/hilla-lit-form";
import type Counter_1 from "./Counter.js";
import TableauModel_1 from "./TableauModel.js";
class CounterModel<T extends Counter_1 = Counter_1> extends ObjectModel_1<T> {
    static override createEmptyValue = makeObjectEmptyValueCreator_1(CounterModel);
    get id(): NumberModel_1 {
        return this[_getPropertyModel_1]("id", (parent, key) => new NumberModel_1(parent, key, true, { meta: { annotations: [{ name: "jakarta.persistence.Id" }], javaType: "java.lang.Long" } }));
    }
    get value(): NumberModel_1 {
        return this[_getPropertyModel_1]("value", (parent, key) => new NumberModel_1(parent, key, true, { validators: [new NotNull_1()], meta: { javaType: "java.lang.Integer" } }));
    }
    get isActive(): BooleanModel_1 {
        return this[_getPropertyModel_1]("isActive", (parent, key) => new BooleanModel_1(parent, key, true, { validators: [new NotNull_1()], meta: { javaType: "java.lang.Boolean" } }));
    }
    get type(): StringModel_1 {
        return this[_getPropertyModel_1]("type", (parent, key) => new StringModel_1(parent, key, true, { validators: [new NotNull_1()], meta: { javaType: "java.lang.String" } }));
    }
    get tableau(): TableauModel_1 {
        return this[_getPropertyModel_1]("tableau", (parent, key) => new TableauModel_1(parent, key, true, { meta: { annotations: [{ name: "jakarta.persistence.ManyToOne" }] } }));
    }
}
export default CounterModel;
