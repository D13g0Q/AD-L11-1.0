const UserController = require("./user-controller");
const User = require("./user");

let userController;

beforeEach(() => {
  userController = new UserController();
});


test("add() agrega un usuario que no está en la lista", () => {
  const user = new User(1, "Diego", "diego@example.com");
  userController.add(user);
  expect(userController.getUsers()).toContain(user);
});


test("remove() no elimina nada si el usuario no está en la lista", () => {
  const user = new User(2, "Santiago", "santiago@example.com");
  userController.remove(user); // nunca se agregó
  expect(userController.getUsers()).not.toContain(user);
});


test("findByEmail() encuentra un usuario existente", () => {
  const user = new User(3, "Ana", "ana@example.com");
  userController.add(user);
  expect(userController.findByEmail("ana@example.com")).toBe(user);
});

test("findByEmail() devuelve undefined si no existe", () => {
  expect(userController.findByEmail("noexiste@example.com")).toBeUndefined();
});


test("findById() encuentra un usuario existente", () => {
  const user = new User(4, "Luis", "luis@example.com");
  userController.add(user);
  expect(userController.findById(4)).toBe(user);
});

test("findById() devuelve undefined si no existe", () => {
  expect(userController.findById(999)).toBeUndefined();
});
