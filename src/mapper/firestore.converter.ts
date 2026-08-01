import { DocumentData, QueryDocumentSnapshot, SnapshotOptions } from "firebase/firestore";
import Category from "../types/category.type";
import User from "../types/user.type";

export const categoryConverter = {
  fromFirestore(snapshot: QueryDocumentSnapshot, options: SnapshotOptions): Category {
    const data = snapshot.data(options);

    return {
      id: data.id,
      displayName: data.displayName,
      imageUrl: data.imageUrl,
      name: data.name,
      products: data.products,
    }
  },
  toFirestore(category: Category): DocumentData {
    return { ...category }
  }
}

export const userConverter = {
  fromFirestore(snapshot: QueryDocumentSnapshot, options: SnapshotOptions): User {
    const data = snapshot.data(options);

    return {
      id: data.id,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      provider: data.provider,
    }
  },
  toFirestore(user: User): DocumentData {
    return { ...user }
  }
}