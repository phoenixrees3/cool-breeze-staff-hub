export const departments = [
  {
    id: 'field-technicians',
    name: 'Field Technicians',
    path: '/departments/field-technicians',
    icon: 'HardHat',
    description: 'Dispatch protocols, on-site standards, van checklists, and quick reference specs.',
    section: 'departments',
  },
  {
    id: 'human-resources',
    name: 'Human Resources',
    path: '/departments/human-resources',
    icon: 'Users',
    description: 'Hiring pipeline, policies, certifications, and performance review schedules.',
    section: 'departments',
  },
  {
    id: 'finance-accounting',
    name: 'Finance & Accounting',
    path: '/departments/finance-accounting',
    icon: 'DollarSign',
    description: 'Invoicing, pricing, payroll, expense policy, and monthly KPI targets.',
    section: 'departments',
  },
  {
    id: 'safety-compliance',
    name: 'Safety & Compliance',
    path: '/departments/safety-compliance',
    icon: 'Shield',
    description: 'LOTO, refrigerant handling, PPE, emergency procedures, and safety matrix.',
    section: 'departments',
  },
  {
    id: 'customer-service',
    name: 'Customer Service',
    path: '/departments/customer-service',
    icon: 'Phone',
    description: 'Phone scripts, booking flow, complaint handling, and review generation.',
    section: 'departments',
  },
  {
    id: 'admin-management',
    name: 'Admin & Management',
    path: '/departments/admin-management',
    icon: 'Building2',
    description: 'Dispatch rules, communication templates, software access, and reporting.',
    section: 'departments',
  },
]

export const departmentById = Object.fromEntries(departments.map((d) => [d.id, d]))

export const departmentByPath = Object.fromEntries(departments.map((d) => [d.path, d]))
