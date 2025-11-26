import { gql } from "apollo-server";



export const typeDefs = gql`
  type User {
    _id: ID!
    nombre: String!
    email: String!
  }

  type Post {
    _id: ID
    titulo: String
    contenido: String
    autor: String
    fechaDeCreacion: String
  }

  type Query {
    me: User
    Posts: [Post]!
    Post(id: ID!): Post
  }

  type Mutation {
    addPost(titulo: String!, contenido: String!, autor: String!, fechaDeCreacion:String!): Post!
    register(nombre: String!, email: String!, password: String!): String!
    login(email: String!, password: String!): String!
  }
`;