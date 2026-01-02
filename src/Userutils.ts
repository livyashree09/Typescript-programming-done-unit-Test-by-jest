// const users:user[] = [
//    { id:1,name:"Alice",age:30,city:"New york",email:"Alice@company.com",role:"admin",active:"true"},
//    {id:2,name:"Bob",age:25,city:"los angeles",email:"Bob@company.com",role:"Developer",active:"false"},
//    {id:3,name:"charlie",age:35,city:"chicago",email:"charlie@company.com",role:"software engineer",active:"true"},
//    {id:4,name:"David",age:28,city:"london",email:"David@company.com",role:"software engineer",active:"false"},
//    {id:5,name:"Eve",age:32,city:"paris",email:"eve@company.com",role:"Designer",active:"true"}
// ];


export interface User {
  id: number;
  name: string;
  role: "student" | "developer" | "admin";
  active: boolean;
}

export function toggleUserStatus(users: User[], userId: number): User[] {
  return users.map(user =>
    user.id === userId
      ? { ...user, active: !user.active }
      : user
  );
}

export function getActiveUsers(users:User[]):User[]{
    return users.filter(user=>user.active);
}

export function validateUser(user:Partial<User>):boolean{
    if(!user.name || user.name.trim()===" ") return false;
    if(!user.role) return false;
    return true;
}


