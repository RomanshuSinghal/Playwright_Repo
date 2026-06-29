import { faker } from '@faker-js/faker';
import { format } from 'date-fns';
import fs from 'node:fs';
import path from 'node:path';

type ValidUser = {
  title: string;
  username: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  MobileNumber: string;
  dob: string;
};

type SignupData = {
  validUser: ValidUser;
};

const generatedDataPath = path.join(__dirname, 'SigupData.generated.json');

function createSignupData(): SignupData {
  const validUser: ValidUser = {
    title: 'Mrs',
    username: faker.person.fullName(),
    email: `TestUser${Date.now()}${faker.number.int({ min: 100, max: 999 })}@gmail.com`,
    password: 'Test@1234',
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    company: faker.company.name(),
    address: faker.location.postalAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    zip: faker.location.zipCode(),
    MobileNumber: faker.phone.number(),
    dob: format(faker.date.birthdate({ min: 18, max: 65, mode: 'age' }), 'dd/MM/yyyy')
  };

  return { validUser };
}

function loadSignupData(): SignupData {
  if (fs.existsSync(generatedDataPath)) {
    return JSON.parse(fs.readFileSync(generatedDataPath, 'utf-8')) as SignupData;
  }

  const data = createSignupData();
  fs.writeFileSync(generatedDataPath, JSON.stringify(data, null, 2));
  return data;
}

export const signupData = loadSignupData();

