import { Plans } from "./plans";
import {Users } from "./user";

export class UserPlans {
  userPlanId: number | undefined;
  plans: Plans | undefined;
  users: Users | undefined;
  autoTerminated: boolean | undefined;
  alertRequired: boolean | undefined;
  requiredFrom: Date | undefined;
  requiredTo: Date | undefined; 
  planStatus!: string;
  rejectionComment!: string;
  isSubscribed!: boolean;
}
