"use strict";
// Task 6 (50 min) - Convert FormValidator to TypeScript
// 677. Define Rule<T = unknown> = { required?: boolean; minLength?: number; pattern?: RegExp;
// custom?: (v: T) => string | null }
// 678. Build FormValidator<T extends Record<string, unknown>>(form, rules: { [K in keyof T]?:
// Rule<T[K]>[] })
// 679. validate returns { valid: boolean; errors: Partial<Record<keyof T, string>> }
// 680. All state private. All public methods have explicit return types. Zero any.
class FormValidator {
    form;
    rules;
    constructor(form, rules) {
        this.form = form;
        this.rules = rules;
    }
    validate() {
        let valid = true;
        const errors = {};
        Object.keys(this.form).forEach((key) => {
            if (typeof this.rules[key] === "object") {
                Object.keys(this.rules[key]).forEach((rule) => {
                    if (rule === "required") {
                        if (typeof this.form[key] === "string") {
                            const value = this.form[key];
                            const error = this.required(value);
                            if (error) {
                                errors[key] = error;
                                valid = false;
                            }
                        }
                    }
                    if (rule === "minLength") {
                        if (typeof this.form[key] === "string") {
                            const value = this.form[key];
                            const error = this.minLength(value, this.rules[key]?.minLength);
                            if (error) {
                                errors[key] = error;
                                valid = false;
                            }
                        }
                    }
                    if (rule === "pattern") {
                        if (typeof this.form[key] === "string") {
                            const value = this.form[key];
                            const error = this.pattern(value, this.rules[key]?.pattern);
                            if (error) {
                                errors[key] = error;
                                valid = false;
                            }
                        }
                    }
                    if (rule === "custom") {
                        const error = this.custom(this.form[key], this.rules[key]?.custom);
                        if (error) {
                            errors[key] = error;
                            valid = false;
                        }
                    }
                });
            }
        });
        return { valid, errors };
    }
    required(value) {
        if (value === "")
            return "input is required";
        return null;
    }
    minLength(value, n) {
        if (!n)
            return null;
        if (value.length <= n)
            return `input is less than ${n}`;
        return null;
    }
    pattern(value, p) {
        if (!p)
            return null;
        if (!p.test(value))
            return `input does match required pattern`;
        return null;
    }
    custom(value, customFnc) {
        if (!customFnc)
            return null;
        return customFnc(value);
    }
}
const rules = {
    name: {
        required: true,
        minLength: 6,
    },
    email: {
        required: true,
        pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    },
};
const form = {
    name: "",
    email: "b",
};
const formValidator = new FormValidator(form, rules);
console.log(formValidator.validate());
form.name = "Benison";
form.email = "benison@example.com";
console.log(formValidator.validate());
