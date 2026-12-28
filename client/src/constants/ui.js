// UI-level constants shared by React components. Keep visual mappings here so
// a component never needs to know colour class strings or asset file names.

import confirmedIcon from '../assets/confirmed.svg';
import unclearIcon from '../assets/missing.svg';
import missingIcon from '../assets/unconfirmed.svg';
import typeIcon from '../assets/Type.svg';
import featuresIcon from '../assets/Features.svg';
import pagesIcon from '../assets/Pages.svg';
import contentIcon from '../assets/Content.svg';
import constraintsIcon from '../assets/Constraints.svg';
import deadlineIcon from '../assets/Deadline.svg';
import budgetIcon from '../assets/Budget.svg';
import designIcon from '../assets/Design.svg';
import responsibilityIcon from '../assets/Responsibilities.svg';
import doneIcon from '../assets/Definition-of-done.svg';

export const STORAGE_KEYS = {
  draft: 'briefready-draft',
  theme: 'briefready-theme',
};

export const SAMPLES = [
  'Build a modern website quickly',
  'We need a website for our bakery with 4 pages, a contact form and a gallery. We will provide the photos. Budget is 15000, needed within 3 weeks. Maybe online payments later.',
];

export const STATUS_STYLE = {
  confirmed: 'bg-[#b8f2c2]',
  unclear: 'bg-[#ffe27a]',
  missing: 'bg-[#ffb4a8]',
};

// The order here is the order used by the summary cards and status dropdown.
export const STATUS_ORDER = ['confirmed', 'unclear', 'missing'];

export const STATUS_ICONS = {
  confirmed: confirmedIcon,
  unclear: unclearIcon,
  missing: missingIcon,
};

export const FIELD_ICONS = {
  type: typeIcon,
  features: featuresIcon,
  pages: pagesIcon,
  content: contentIcon,
  constraints: constraintsIcon,
  deadline: deadlineIcon,
  budget: budgetIcon,
  design: designIcon,
  responsibility: responsibilityIcon,
  done: doneIcon,
};
