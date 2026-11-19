export interface AeUserPayload {
  name: string;
  email: string;
  password: string;
  title: 'Mr' | 'Mrs';
  birth_date: string;
  birth_month: string;
  birth_year: string;
  firstname: string;
  lastname: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  zipcode: string;
  state: string;
  city: string;
  mobile_number: string;
}

export function createUniqueAeUser(prefix = 'qa_user'): AeUserPayload {
  const uniqueSuffix = `${Date.now()}_${Math.floor(Math.random() * 100_000)}`;
  return {
    name: `QA_${uniqueSuffix}`,
    email: `${prefix}_${uniqueSuffix}@example.com`,
    password: `QaPass!${uniqueSuffix.slice(-6)}`,
    title: 'Mr',
    birth_date: '15',
    birth_month: '6',
    birth_year: '1998',
    firstname: 'QA',
    lastname: 'Tester',
    company: 'Capstone QA Lab',
    address1: '123 Test Automation Lane',
    address2: 'Suite 400',
    country: 'United States',
    zipcode: '10001',
    state: 'New York',
    city: 'New York',
    mobile_number: '5551234567',
  };
}