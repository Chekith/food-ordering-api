"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentResponse = exports.PaymentMethodResponse = exports.ProcessPaymentInput = exports.UpdatePaymentMethodInput = exports.CreatePaymentMethodInput = void 0;
const class_validator_1 = require("class-validator");
class CreatePaymentMethodInput {
}
exports.CreatePaymentMethodInput = CreatePaymentMethodInput;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['credit_card', 'debit_card', 'paypal', 'upi']),
    __metadata("design:type", String)
], CreatePaymentMethodInput.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePaymentMethodInput.prototype, "provider", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePaymentMethodInput.prototype, "lastFour", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePaymentMethodInput.prototype, "expiryDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], CreatePaymentMethodInput.prototype, "isDefault", void 0);
class UpdatePaymentMethodInput {
}
exports.UpdatePaymentMethodInput = UpdatePaymentMethodInput;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['credit_card', 'debit_card', 'paypal', 'upi']),
    __metadata("design:type", String)
], UpdatePaymentMethodInput.prototype, "type", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdatePaymentMethodInput.prototype, "provider", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdatePaymentMethodInput.prototype, "lastFour", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdatePaymentMethodInput.prototype, "expiryDate", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdatePaymentMethodInput.prototype, "isDefault", void 0);
class ProcessPaymentInput {
}
exports.ProcessPaymentInput = ProcessPaymentInput;
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ProcessPaymentInput.prototype, "orderId", void 0);
__decorate([
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], ProcessPaymentInput.prototype, "paymentMethodId", void 0);
class PaymentMethodResponse {
}
exports.PaymentMethodResponse = PaymentMethodResponse;
class PaymentResponse {
}
exports.PaymentResponse = PaymentResponse;
//# sourceMappingURL=payment.dto.js.map