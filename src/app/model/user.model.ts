import { Prison } from "./prison.model"

export class User {
    userName: string
    userFirstName: string
    userLastName: string
    userPassword1: string
    userPassword2: string
    prison: Prison;
    role: {id: number, label: string};
}