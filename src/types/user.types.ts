export interface User {
  id: string;
  title: string;
  firstName: string;
  lastName: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  nationality: string;
  citizenId1?: string;
  citizenId2?: string;
  citizenId3?: string;
  citizenId4?: string;
  citizenId5?: string;
  gender: string;
  phonePrefix: string;
  phone: string;
  passport?: string;
  salary: string;
}

export interface UsersType {
  users: User[];
  updatingUser: User | null;
  isResetForm: boolean;
}
