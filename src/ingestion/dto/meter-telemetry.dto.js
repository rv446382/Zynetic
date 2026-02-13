"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MeterTelemetryDto = void 0;
var class_validator_1 = require("class-validator");
var MeterTelemetryDto = function () {
    var _a;
    var _meterId_decorators;
    var _meterId_initializers = [];
    var _meterId_extraInitializers = [];
    var _kwhConsumedAc_decorators;
    var _kwhConsumedAc_initializers = [];
    var _kwhConsumedAc_extraInitializers = [];
    var _voltage_decorators;
    var _voltage_initializers = [];
    var _voltage_extraInitializers = [];
    var _timestamp_decorators;
    var _timestamp_initializers = [];
    var _timestamp_extraInitializers = [];
    return _a = /** @class */ (function () {
            function MeterTelemetryDto() {
                this.meterId = __runInitializers(this, _meterId_initializers, void 0);
                this.kwhConsumedAc = (__runInitializers(this, _meterId_extraInitializers), __runInitializers(this, _kwhConsumedAc_initializers, void 0));
                this.voltage = (__runInitializers(this, _kwhConsumedAc_extraInitializers), __runInitializers(this, _voltage_initializers, void 0));
                this.timestamp = (__runInitializers(this, _voltage_extraInitializers), __runInitializers(this, _timestamp_initializers, void 0));
                __runInitializers(this, _timestamp_extraInitializers);
            }
            return MeterTelemetryDto;
        }()),
        (function () {
            var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _meterId_decorators = [(0, class_validator_1.IsString)(), (0, class_validator_1.IsNotEmpty)()];
            _kwhConsumedAc_decorators = [(0, class_validator_1.IsNumber)()];
            _voltage_decorators = [(0, class_validator_1.IsNumber)()];
            _timestamp_decorators = [(0, class_validator_1.IsDateString)()];
            __esDecorate(null, null, _meterId_decorators, { kind: "field", name: "meterId", static: false, private: false, access: { has: function (obj) { return "meterId" in obj; }, get: function (obj) { return obj.meterId; }, set: function (obj, value) { obj.meterId = value; } }, metadata: _metadata }, _meterId_initializers, _meterId_extraInitializers);
            __esDecorate(null, null, _kwhConsumedAc_decorators, { kind: "field", name: "kwhConsumedAc", static: false, private: false, access: { has: function (obj) { return "kwhConsumedAc" in obj; }, get: function (obj) { return obj.kwhConsumedAc; }, set: function (obj, value) { obj.kwhConsumedAc = value; } }, metadata: _metadata }, _kwhConsumedAc_initializers, _kwhConsumedAc_extraInitializers);
            __esDecorate(null, null, _voltage_decorators, { kind: "field", name: "voltage", static: false, private: false, access: { has: function (obj) { return "voltage" in obj; }, get: function (obj) { return obj.voltage; }, set: function (obj, value) { obj.voltage = value; } }, metadata: _metadata }, _voltage_initializers, _voltage_extraInitializers);
            __esDecorate(null, null, _timestamp_decorators, { kind: "field", name: "timestamp", static: false, private: false, access: { has: function (obj) { return "timestamp" in obj; }, get: function (obj) { return obj.timestamp; }, set: function (obj, value) { obj.timestamp = value; } }, metadata: _metadata }, _timestamp_initializers, _timestamp_extraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
}();
exports.MeterTelemetryDto = MeterTelemetryDto;
