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
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VehicleTelemetry = void 0;
var typeorm_1 = require("typeorm");
var VehicleTelemetry = function () {
    var _classDecorators = [(0, typeorm_1.Entity)('vehicle_telemetry'), (0, typeorm_1.Index)(['vehicleId', 'timestamp'])];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var _id_decorators;
    var _id_initializers = [];
    var _id_extraInitializers = [];
    var _vehicleId_decorators;
    var _vehicleId_initializers = [];
    var _vehicleId_extraInitializers = [];
    var _soc_decorators;
    var _soc_initializers = [];
    var _soc_extraInitializers = [];
    var _kwhDeliveredDc_decorators;
    var _kwhDeliveredDc_initializers = [];
    var _kwhDeliveredDc_extraInitializers = [];
    var _batteryTemp_decorators;
    var _batteryTemp_initializers = [];
    var _batteryTemp_extraInitializers = [];
    var _timestamp_decorators;
    var _timestamp_initializers = [];
    var _timestamp_extraInitializers = [];
    var VehicleTelemetry = _classThis = /** @class */ (function () {
        function VehicleTelemetry_1() {
            this.id = __runInitializers(this, _id_initializers, void 0);
            this.vehicleId = (__runInitializers(this, _id_extraInitializers), __runInitializers(this, _vehicleId_initializers, void 0));
            this.soc = (__runInitializers(this, _vehicleId_extraInitializers), __runInitializers(this, _soc_initializers, void 0));
            this.kwhDeliveredDc = (__runInitializers(this, _soc_extraInitializers), __runInitializers(this, _kwhDeliveredDc_initializers, void 0));
            this.batteryTemp = (__runInitializers(this, _kwhDeliveredDc_extraInitializers), __runInitializers(this, _batteryTemp_initializers, void 0));
            this.timestamp = (__runInitializers(this, _batteryTemp_extraInitializers), __runInitializers(this, _timestamp_initializers, void 0));
            __runInitializers(this, _timestamp_extraInitializers);
        }
        return VehicleTelemetry_1;
    }());
    __setFunctionName(_classThis, "VehicleTelemetry");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        _id_decorators = [(0, typeorm_1.PrimaryGeneratedColumn)('uuid')];
        _vehicleId_decorators = [(0, typeorm_1.Column)()];
        _soc_decorators = [(0, typeorm_1.Column)('float')];
        _kwhDeliveredDc_decorators = [(0, typeorm_1.Column)('float')];
        _batteryTemp_decorators = [(0, typeorm_1.Column)('float')];
        _timestamp_decorators = [(0, typeorm_1.Column)('timestamp')];
        __esDecorate(null, null, _id_decorators, { kind: "field", name: "id", static: false, private: false, access: { has: function (obj) { return "id" in obj; }, get: function (obj) { return obj.id; }, set: function (obj, value) { obj.id = value; } }, metadata: _metadata }, _id_initializers, _id_extraInitializers);
        __esDecorate(null, null, _vehicleId_decorators, { kind: "field", name: "vehicleId", static: false, private: false, access: { has: function (obj) { return "vehicleId" in obj; }, get: function (obj) { return obj.vehicleId; }, set: function (obj, value) { obj.vehicleId = value; } }, metadata: _metadata }, _vehicleId_initializers, _vehicleId_extraInitializers);
        __esDecorate(null, null, _soc_decorators, { kind: "field", name: "soc", static: false, private: false, access: { has: function (obj) { return "soc" in obj; }, get: function (obj) { return obj.soc; }, set: function (obj, value) { obj.soc = value; } }, metadata: _metadata }, _soc_initializers, _soc_extraInitializers);
        __esDecorate(null, null, _kwhDeliveredDc_decorators, { kind: "field", name: "kwhDeliveredDc", static: false, private: false, access: { has: function (obj) { return "kwhDeliveredDc" in obj; }, get: function (obj) { return obj.kwhDeliveredDc; }, set: function (obj, value) { obj.kwhDeliveredDc = value; } }, metadata: _metadata }, _kwhDeliveredDc_initializers, _kwhDeliveredDc_extraInitializers);
        __esDecorate(null, null, _batteryTemp_decorators, { kind: "field", name: "batteryTemp", static: false, private: false, access: { has: function (obj) { return "batteryTemp" in obj; }, get: function (obj) { return obj.batteryTemp; }, set: function (obj, value) { obj.batteryTemp = value; } }, metadata: _metadata }, _batteryTemp_initializers, _batteryTemp_extraInitializers);
        __esDecorate(null, null, _timestamp_decorators, { kind: "field", name: "timestamp", static: false, private: false, access: { has: function (obj) { return "timestamp" in obj; }, get: function (obj) { return obj.timestamp; }, set: function (obj, value) { obj.timestamp = value; } }, metadata: _metadata }, _timestamp_initializers, _timestamp_extraInitializers);
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        VehicleTelemetry = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return VehicleTelemetry = _classThis;
}();
exports.VehicleTelemetry = VehicleTelemetry;
