export class Users {
  userId: number | undefined;
  fullName: string | undefined;
  mailId: string | undefined;
  phoneNumber: string | undefined;
  ssn: string | undefined;
  addressLine1: string | undefined;
  addressLine2: string | undefined;
  zipcode: string | undefined;
  password: string |undefined;
  confirmPassword: string |undefined;
  status: string ="NEW";
  rejectionComment: string | undefined;
  role: string ="User";
}
