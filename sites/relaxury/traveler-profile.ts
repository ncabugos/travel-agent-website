/**
 * Relaxury Travel by Josie: traveler profile form definition.
 *
 * Mirrors the questionnaire she ran in TravelJoy, with typos fixed and the
 * wording kept as hers. One list drives the form, the server-side validation
 * and the email to her, so a question is added or changed in one place.
 */

export type ProfileField =
  | { kind: 'text' | 'email' | 'tel' | 'date' | 'textarea'; name: string; label: string; required?: boolean; half?: boolean; autoComplete?: string; hint?: string }
  | { kind: 'radio' | 'checkboxes'; name: string; label: string; required?: boolean; options: string[]; hint?: string }
  | { kind: 'select'; name: string; label: string; required?: boolean; options: string[]; hint?: string }
  | { kind: 'agree'; name: string; label: string; text: string }

export interface ProfileSection {
  title: string
  note?: string
  fields: ProfileField[]
}

const AGREE = 'Yes, I understand and agree'

export const TERMS_URL =
  'https://drive.google.com/file/d/1r9nR8OvwAnNFayhLGBG_UtozqasBhjoW/view?usp=sharing'

export const PROFILE_SECTIONS: ProfileSection[] = [
  {
    title: 'Your details',
    fields: [
      { kind: 'text', name: 'first_name', label: 'First name', required: true, half: true, autoComplete: 'given-name' },
      { kind: 'text', name: 'last_name', label: 'Last name', required: true, half: true, autoComplete: 'family-name' },
      { kind: 'text', name: 'preferred_name', label: 'Preferred name', required: true, half: true, autoComplete: 'nickname' },
      { kind: 'email', name: 'email', label: 'Email address', required: true, half: true, autoComplete: 'email' },
      { kind: 'tel', name: 'phone', label: 'Phone number', required: true, half: true, autoComplete: 'tel' },
      { kind: 'text', name: 'street', label: 'Street address', half: true, autoComplete: 'address-line1' },
      { kind: 'text', name: 'city', label: 'City', half: true, autoComplete: 'address-level2' },
      { kind: 'text', name: 'state', label: 'State', half: true, autoComplete: 'address-level1' },
      { kind: 'text', name: 'zip', label: 'Zip', half: true, autoComplete: 'postal-code' },
    ],
  },
  {
    title: 'Co-traveler',
    note: 'Leave blank if you are traveling alone.',
    fields: [
      { kind: 'text', name: 'co_first_name', label: 'First name', half: true },
      { kind: 'text', name: 'co_last_name', label: 'Last name', half: true },
      { kind: 'email', name: 'co_email', label: 'Email address', half: true },
    ],
  },
  {
    title: 'About your trip',
    fields: [
      { kind: 'text', name: 'destination', label: 'Where would you like to go?', required: true },
      { kind: 'date', name: 'depart', label: 'When would you like to depart?', half: true },
      { kind: 'date', name: 'return', label: 'When would you like to return?', half: true },
      {
        kind: 'radio', name: 'flexible', label: 'Are your dates flexible?',
        options: ['Yes, I am flexible based on availability', 'No, I have specific dates that I must maintain'],
      },
      { kind: 'text', name: 'departure_city', label: 'What is your departure city or preferred starting airport?' },
      { kind: 'text', name: 'occasion', label: 'Is this vacation to celebrate anything special?' },
      { kind: 'text', name: 'adults', label: 'How many adult travelers?', half: true },
      { kind: 'text', name: 'children', label: 'How many child travelers, and what are their ages?', half: true },
      {
        kind: 'textarea', name: 'travelers', required: true,
        label: 'Who will be traveling with you?',
        hint: 'List all full names (including middle) and birthdates, as shown on each passport.',
      },
      {
        kind: 'radio', name: 'budget', required: true,
        label: 'What is your budget for all travelers?',
        hint: 'This is a general starting point and can always be changed later.',
        options: [
          '$1,000 to $5,000', '$5,000 to $10,000', '$10,000 to $15,000', '$15,000 to $20,000',
          '$20,000 to $25,000', '$25,000 to $30,000', '$30,000 to $35,000', '$35,000 to $40,000',
          '$40,000 to $45,000', '$45,000 to $50,000', '$50,000+',
        ],
      },
    ],
  },
  {
    title: 'Your preferences',
    fields: [
      {
        kind: 'checkboxes', name: 'components',
        label: 'What would you like help with?', hint: 'Check all that apply.',
        options: ['Flights', 'Accommodations', 'Transportation (car rental, trains, etc.)', 'Excursions & tours', 'Insurance', 'Other'],
      },
      {
        kind: 'radio', name: 'accommodation_style',
        label: 'What best describes your desired accommodation style?',
        options: ['Luxury & exclusive', 'Boutique & charming', 'Centrally located & functional', 'Large resort', 'Other'],
      },
      {
        kind: 'textarea', name: 'must_haves', label: 'What are your hotel must-haves?',
        hint: 'For example a gym, pool, on-site restaurant, or bar.',
      },
      {
        kind: 'checkboxes', name: 'priorities',
        label: 'What best describes your travel priorities?', hint: 'Check all that apply.',
        options: ['Local culture & education', 'Art & architecture', 'Food & wine', 'Adventure', 'Dramatic views & landscapes', 'Spa & wellness', 'Rest & relaxation'],
      },
      { kind: 'textarea', name: 'vision', label: 'What else would you like me to know about your ideal vacation?' },
      {
        kind: 'text', name: 'allergies', required: true,
        label: 'Do any travelers have allergies I should be aware of?',
        hint: 'I will do my best to accommodate. Enter "None" if not.',
      },
      { kind: 'text', name: 'referral', label: 'Who can I thank for referring you?' },
      {
        kind: 'select', name: 'newsletter', required: true,
        label: 'Would you like to subscribe to our newsletter?',
        options: ['Yes, sign me up', 'No, I get too many emails'],
      },
    ],
  },
  {
    title: 'The fine print',
    fields: [
      {
        kind: 'agree', name: 'agree_bundled', label: 'Bundled rates',
        text: 'Some of our proposals come from suppliers who provide bundled rates without breaking down individual components. This practice protects our partners, who may have confidential, contracted rates from local vendors, and creates a seamless approach to your travel plans. Your proposal may come as one packaged rate, and itemized pricing will not be available.',
      },
      {
        kind: 'agree', name: 'agree_communication', label: 'How we communicate',
        text: 'While planning your trip, we will primarily be in contact by email or scheduled phone calls. This gives you the best level of service and ensures no important information is overlooked. We strongly discourage questions by text message, to maintain accuracy and clarity while we plan your trip. Before your departure date, we will provide the best local contact information for prompt assistance after business hours. Unscheduled calls and texts are available to you for any emergencies that arise during travel.',
      },
      {
        kind: 'agree', name: 'agree_fee', label: 'Planning fee',
        text: 'There is a $300 planning fee associated with the creation of your personalized itinerary. During our complimentary intake call, we will discuss your travel goals and answer any questions about the fee.',
      },
    ],
  },
]

export const AGREE_LABEL = AGREE

export const PROFILE_FIELDS: ProfileField[] = PROFILE_SECTIONS.flatMap((s) => s.fields)
