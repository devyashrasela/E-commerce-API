import { getDb } from "../../config/mongodb.js";

export default class UserModel {
    constructor(name, email, password, type) {
        this.id = users.length + 1;
        this.name = name;
        this.email = email;
        this.password = password;
        this.type = type;
    }

    static async SignUp(name, email, password, type) {
        try {
            const db = getDb();
            const collection = db.collection("users");
            const newUser = new UserModel(name, email, password, type);
            await collection.insertOne(newUser)
                .then(result => console.log(result))
                .catch(err => {
                    console.log(err);
                });
                return newUser;
        }
        catch (err) {
            return false;
        }
        
    }

    static SignIn(email, password) {
        const user = users.find(u => u.email == email && u.password == password);
        return user;
    }

    static getAll() {
        return users;
    }
}

var users = [
    {
        id: 1,
        name: "Seller User",
        email: "saller@ecom.com",
        password: "password1",
        type: "saller",
    },
    {
        id: 2,
        name: "Devyash Rasela",
        email: "devyash@gmail.com",
        password: "123",
        type: "Owner",
    },
]