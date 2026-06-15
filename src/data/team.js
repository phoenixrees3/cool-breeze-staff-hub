const avatarColors = [
  'bg-blue-600',
  'bg-emerald-600',
  'bg-violet-600',
  'bg-amber-600',
  'bg-rose-600',
  'bg-cyan-600',
  'bg-indigo-600',
  'bg-orange-600',
]

export const teamMembers = [
  {
    id: 'tm-1',
    name: 'Dave Martinez',
    role: 'Owner / GM',
    phone: '(239) 555-0199',
    email: 'dave@coolbreezehvac.com',
    department: 'Admin & Management',
    certifications: ['EPA 608', 'NATE'],
  },
  {
    id: 'tm-2',
    name: 'Sarah Chen',
    role: 'Office Manager',
    phone: '(239) 555-0102',
    email: 'sarah@coolbreezehvac.com',
    department: 'Admin & Management',
    certifications: [],
  },
  {
    id: 'tm-3',
    name: 'Mike Reyes',
    role: 'Lead Technician',
    phone: '(239) 555-0103',
    email: 'mike@coolbreezehvac.com',
    department: 'Field Technicians',
    certifications: ['EPA 608', 'NATE', 'OSHA 10'],
  },
  {
    id: 'tm-4',
    name: 'James Holloway',
    role: 'Senior Technician',
    phone: '(239) 555-0104',
    email: 'james@coolbreezehvac.com',
    department: 'Field Technicians',
    certifications: ['EPA 608', 'NATE', 'OSHA 10'],
  },
  {
    id: 'tm-5',
    name: 'Tyler Brooks',
    role: 'Technician',
    phone: '(239) 555-0105',
    email: 'tyler@coolbreezehvac.com',
    department: 'Field Technicians',
    certifications: ['EPA 608', 'OSHA 10'],
  },
  {
    id: 'tm-6',
    name: 'Kevin Park',
    role: 'Apprentice Technician',
    phone: '(239) 555-0106',
    email: 'kevin@coolbreezehvac.com',
    department: 'Field Technicians',
    certifications: ['OSHA 10'],
  },
  {
    id: 'tm-7',
    name: 'Lisa Torres',
    role: 'Customer Service Rep',
    phone: '(239) 555-0107',
    email: 'lisa@coolbreezehvac.com',
    department: 'Customer Service',
    certifications: [],
  },
  {
    id: 'tm-8',
    name: 'Marcus Webb',
    role: 'Warehouse / Parts',
    phone: '(239) 555-0108',
    email: 'marcus@coolbreezehvac.com',
    department: 'Field Technicians',
    certifications: ['OSHA 10'],
  },
].map((member, index) => ({
  ...member,
  avatarColor: avatarColors[index % avatarColors.length],
  initials: member.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2),
}))

export const currentUser = teamMembers.find((m) => m.name === 'Mike Reyes')
