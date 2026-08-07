type userData = {
  country: string;
};

interface UserProps {
  userRole: 'USER' | 'ADMIN';
  email: string;
  firstName: string;
  lastName: string;
  data: userData;
}

interface UserPropsRecons extends UserProps {
  userId: string;
}

export class User {
  private constructor(
    private readonly userId: string | null,
    private userRole: 'USER' | 'ADMIN',
    private email: string,
    private firstName: string,
    private lastName: string,
    private data: userData,
  ) {}

  static create(props: UserProps): User {
    return new User(
      null,
      props.userRole,
      props.email,
      props.firstName,
      props.lastName,
      props.data,
    );
  }

  static reconstitute(props: UserPropsRecons): User {
    return new User(
      props.userId,
      props.userRole,
      props.email,
      props.firstName,
      props.lastName,
      props.data,
    );
  }

  update(props: Partial<Omit<UserProps, 'userId'>>) {
    if (props.userRole !== undefined) this.userRole = props.userRole;
    if (props.email !== undefined) this.email = props.email;
    if (props.firstName !== undefined) this.firstName = props.firstName;
    if (props.lastName !== undefined) this.lastName = props.lastName;
    if (props.data !== undefined) this.data = props.data;
  }

  getUserRole(): 'USER' | 'ADMIN' {
    return this.userRole;
  }

  getEmal(): string {
    return this.email;
  }

  getFirsName(): string {
    return this.firstName;
  }

  getLastName(): string {
    return this.lastName;
  }

  getUserData(): userData {
    return this.data;
  }
  getUserId(): string | null {
    return this.userId;
  }
}
