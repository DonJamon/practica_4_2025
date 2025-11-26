import { ObjectId } from "mongodb";
import { getDB } from "../db/mongo"
import { IResolvers } from "@graphql-tools/utils";
import { usersPosts } from "../types/Users";
import { createUser, validateUser } from "../collections/usersPosts";
import { signToken } from "../auth";

const nameCollection = "Posts";

export const resolvers: IResolvers = {
  Query: {
    Posts: async () => {
      const db = getDB();
      return db.collection(nameCollection).find().toArray();
    },

    Post: async (_, { id }) => {
      const db = getDB();
      return db.collection(nameCollection).findOne({ _id: new ObjectId(id) });
    },
    me: async (_, __, { user }) => {
      if (!user) return null;
      return {
        _id: user._id.toString(),
        nombre: user.nombre,
        email: user.email,
      };
    },
  },

  Mutation: {
    addPost: async (_, { titulo, contenido, autor, fechaDeCreacion }) => {
      const db = getDB();
      const result = await db.collection(nameCollection).insertOne({
        titulo,
        contenido,
        autor,
        fechaDeCreacion
      });
      return {
        _id: result.insertedId,
        titulo,
        contenido,
        autor,
        fechaDeCreacion
      };
    },
    register: async (
      _,
      { nombre, email, password }: { nombre:string; email: string; password: string }
    ) => {
      const userId = await createUser(nombre, email, password);
      return signToken(userId);
    },
    login: async (
      _,
      { email, password }: { email: string; password: string }
    ) => {
      const user = await validateUser(email, password);
      if (!user) throw new Error("Invalid credentials");
      return signToken(user._id.toString());
    },
  },
};