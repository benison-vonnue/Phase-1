// Task 2 (45 min) - Utility Types in Practice
// 627. Write updateUser(id: string, changes: Partial<User>): Promise<User>
// 628. Write createRequiredUser(data: Required<User>): User enforcing all fields are present
// 629. Build UserPreview = Pick<User, 'id' | 'name' | 'avatar'> - return type for a list endpoint
// 630. Build UserInput = Omit<User, 'id' | 'createdAt'> - parameter type for a create endpoint
// 631. Build a typed config using Record<ConfigKey, string> where ConfigKey is a union of literal
// strings

interface User {
  id: string;
  name: string;
  createdAt: string;
  avatar: string;
}

async function updateUser(id: string, changes: Partial<User>): Promise<User> {
  const res = await fetch(`https://jsonplaceholder.typicode.com/user/${id}`, {
    method: "PATCH",
    body: JSON.stringify(changes),
  });
  return res.json();
}

function createRequiredUser(data: Required<User>): User {
  return data;
}

type UserPreview = Pick<User, "id" | "name" | "avatar">;

type UserInput = Omit<User, "id" | "createdAt">;

type ConfigKey = "key1" | "key2" | "key3" | "key4";

const config: Record<ConfigKey, string> = {
  key1: "hello world",
  key2: "12",
  key3: "12313",
  key4: "ae1e2",
};

const user: UserInput = {
  name: "Benison",
  avatar: "someAvatar",
};
