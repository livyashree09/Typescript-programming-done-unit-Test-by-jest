import { toggleUserStatus, getActiveUsers, validateUser, type User } from "./Userutils";

const users: User[] = [
  { id: 1, name: "Alice", role: "admin", active: true },
  { id: 2, name: "Bob", role: "developer", active: false },
  { id: 3, name: "Charlie", role: "student", active: true }
];

describe("toggleUserStatus", () => {
  test("toggles active status", () => {
    const result = toggleUserStatus(users, 2);
    expect(result[1].active).toBe(true);
    expect(users[1].active).toBe(false);
  });
});

describe("getActiveUsers", () => {
  test("returns only active users", () => {
    const activeUsers = getActiveUsers(users);
    expect(activeUsers.length).toBe(2);
    expect(activeUsers.every(u => u.active)).toBe(true);
  });
});

describe("validateUser", () => {
  test("valid user returns true", () => {
    expect(validateUser({ name: "Alice", role: "admin" })).toBe(true);
  });

  test("invalid name returns false", () => {
    expect(validateUser({ name: "", role: "student" })).toBe(false);
  });

  test("missing role returns false", () => {
    expect(validateUser({ name: "Bob" })).toBe(false);
  });
});




