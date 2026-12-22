import * as usersDao from "../dao/users.dao.js";

export const findUserByEmail = (email) => usersDao.findByEmail(email);

export const createUser = (data) => usersDao.create(data);
