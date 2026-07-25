// Task 3 (45 min) - Interfaces & Object Types
// 596. Define User interface: id, name, email, role ('admin' | 'viewer' | 'editor'), createdAt, optional
// avatar?: string
// 597. Create five objects satisfying the interface. Try adding an extra property - see the excess
// property check error.
// 598. Create ReadonlyUser = Readonly<User>. Show you cannot mutate its properties.
// 599. Write updateUser(user: User, changes: Partial<User>): User returning a new merged user
// 600. Show the difference between interface and type alias - mostly interchangeable but different
// extension syntax

interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "viewer" | "editor";
  createdAt: string;
  avatar?: string;
}

const user1: User = {
  id: 1,
  name: "benison",
  email: "benison@example.com",
  role: "admin",
  createdAt: "12/10/2026",
};

const user2: User = {
  id: 1,
  name: "benison",
  email: "benison@example.com",
  role: "admin",
  createdAt: "12/10/2026",
  avatar: "https://picsum.photos/800",
};

user2.name = "Aby";

const user3: Readonly<User> = {
  id: 1,
  name: "benison",
  email: "benison@example.com",
  role: "admin",
  createdAt: "12/10/2026",
  avatar: "https://picsum.photos/800",
};

function returnsUser(): User {
  return {
    id: 1,
    name: "benison",
    email: "benison@example.com",
    role: "admin",
    createdAt: "12/10/2026",
  };
}

function updateUser(user: User, changes: Partial<User>): User {
  return { ...user, ...changes };
}
