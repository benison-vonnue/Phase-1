// Task 3 (40 min) - Factory & Builder Patterns
// 454. Build createUser({ name, email, role='viewer', createdAt=Date.now() }) that validates and
// returns a frozen user with an id (use crypto.randomUUID())
// 455. Build QueryBuilder that chains: from(table).where(condition).select(fields).limit(n).build()
// returning a query string
// 456. Build createNotification({ type, message, duration, dismissible }) factory with defaults and a
// show() method

function createUser({ name, email, role = "viewer", createdAt = Date.now() }) {
  const obj = { id: crypto.randomUUID(), name, email, role, createdAt };
  Object.freeze(obj);
  return obj;
}

console.log(
  Object.isFrozen(createUser({ name: "Benison", email: "ben@example.com" })),
); // true

class QueryBuilder {
  constructor() {
    (this.table, this.condition, this.fields, (this.n = null));
  }
  from = (table) => {
    this.table = table;
    return this;
  };

  where = (condition) => {
    this.condition = condition;
    return this;
  };

  select = (...fields) => {
    if (fields.length !== 1) {
      this.fields = fields.join(",");
    } else {
      this.fields = fields[0];
    }
    return this;
  };

  limit = (n) => {
    this.n = n;
    return this;
  };

  build = () => {
    if (!this.table) return;
    let queryString = `SELECT * FROM ${this.table}`;
    if (this.fields) {
      queryString = queryString.replace("*", this.fields);
    }
    if (this.condition) {
      queryString = queryString.concat(` WHERE ${this.condition}`);
    }
    if (this.n) {
      queryString = queryString.concat(` LIMIT ${this.n}`);
    }
    return queryString + ";";
  };
}

const q = new QueryBuilder();
console.log(
  q
    .from("student")
    .select("id", "name")
    .where("marks > 40")
    .limit("10")
    .build(),
);

class PushNotification {
  constructor(message, duration, dismissible) {
    this.message = message;
    this.duration = duration;
    this.dismissible = dismissible;
  }

  show = () => {
    console.log(
      `Push Notification: ${this.message} for ${this.duration} is ${this.dismissible ? "dismissible" : "not dismissible"}`,
    );
  };
}

class ToastNotification {
  constructor(message, duration, dismissible) {
    this.message = message;
    this.duration = duration;
    this.dismissible = dismissible;
  }

  show = () => {
    console.log(
      `Toast Notification: ${this.message} for ${this.duration} is ${this.dismissible ? "dismissible" : "not dismissible"}`,
    );
  };
}

class OverlayNotification {
  constructor(message, duration, dismissible) {
    this.message = message;
    this.duration = duration;
    this.dismissible = dismissible;
  }

  show = () => {
    console.log(
      `Overlay Notification: ${this.message} for ${this.duration} is ${this.dismissible ? "dismissible" : "not dismissible"}`,
    );
  };
}

class Notification {
  notificationType = {
    push: 1,
    toast: 2,
    overlay: 3,
  };

  #notifications = [];

  createNotification = ({
    type = "push",
    message = "This is a push notification test",
    duration = "3000",
    dismissible = true,
  } = {}) => {
    const typeId = this.notificationType[type];
    let notification;
    switch (typeId) {
      case 1:
        notification = new PushNotification(message, duration, dismissible);
        break;
      case 2:
        notification = new ToastNotification(message, duration, dismissible);
        break;
      case 3:
        notification = new OverlayNotification(message, duration, dismissible);
        break;
    }
    this.#notifications.push(notification);
  };

  show = () => {
    this.#notifications.forEach((each) => {
      each.show();
    });
  };
}

const notifications = new Notification();
notifications.createNotification();
notifications.createNotification({
  type: "push",
  message: "Ronaldo scores a banger",
  duration: "infinite",
  dismissible: true,
});
notifications.createNotification({
  type: "toast",
  message: "To-do added",
  duration: "500",
  dismissible: false,
});
notifications.createNotification({
  type: "overlay",
  message: "Subscribe to YouTube Premium now",
  duration: "infinite",
  dismissible: true,
});

notifications.show();
