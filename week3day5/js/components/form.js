class FormValidator {
  constructor(form, rules) {
    this.form = form;
    this.rules = rules;
    this.inputs = this.getFormInputs();
    this.addEventListeners();
    this.flag = true;
  }

  getFormInputs = () => {
    return [
      ...this.form.querySelectorAll("input"),
      ...this.form.querySelectorAll("textarea"),
    ];
  };

  runChecks = (target) => {
    if (target.tagName.toLowerCase() === "button") return;
    let flag = true;
    if (!this.rules[target.name].length) return;
    this.rules[target.name].forEach((fn) => {
      if (flag) {
        if (!fn.apply(target, [])) {
          flag = false;
          this.flag = flag;
        }
      }
    });
    if (!flag) {
      target.setAttribute("aria-invalid", "true");
    } else {
      target.setAttribute("aria-invalid", "false");
      this.flag = true;
    }
  };

  addEventListeners = () => {
    this.form.addEventListener(
      "blur",
      (event) => {
        event.preventDefault();
        this.runChecks(event.target);
      },
      true,
    );

    this.form.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        const btn = this.form.querySelector("button");
        btn.setAttribute("disabled", "true");

        setTimeout(() => {
          for (let each of this.inputs) {
            this.runChecks(each);
          }
          if (this.flag) {
            for (let each of this.inputs) {
              each.value = "";
            }
          }

          btn.removeAttribute("disabled");
          btn.classList.add("submit-success");
          setTimeout(() => {
            btn.classList.remove("submit-success");
          }, 1500);
        }, 1500);
      },
      true,
    );
  };
}

function required() {
  return this.value !== "";
}

function minLength(n) {
  return this.value.length >= n;
}

function maxLength(n) {
  return this.value.length <= n;
}

function pattern(regex) {
  return regex.test(this.value);
}

function email() {
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(this.value);
}

function match(otherField) {
  return (
    this.value === document.querySelector(`input[name=${otherField}]`).value
  );
}

const form = document.querySelector("#form");

const formValidator = new FormValidator(form, {
  "name-input": [
    required,
    function () {
      return minLength.call(this, 2);
    },
  ],
  "email-input": [required, email],
  "phone-input": [
    function () {
      return pattern.call(this, /^[789]\d{9}$/);
    },
  ],
  "message-area": [
    required,
    function () {
      return minLength.call(this, 20);
    },
  ],
  "departament-input": [required],
  "newsletter-input": [],
});
