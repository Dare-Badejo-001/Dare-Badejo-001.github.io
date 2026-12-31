// The contact address comes from the PUBLIC_CONTACT_EMAIL setting (see README).
// The Email link is left out when the setting is empty.
const address = import.meta.env.PUBLIC_CONTACT_EMAIL as string | undefined;

export const links = {
  email: address ? `mailto:${address}` : undefined,
  linkedin: 'https://www.linkedin.com/in/oluwadare-badejo/',
  scholar: 'https://scholar.google.com/citations?hl=en&user=gnYqDV8AAAAJ',
  orcid: 'https://orcid.org/0000-0001-9520-4505',
  github: 'https://github.com/Dare-Badejo-001',
};
export const doiUrl = (doi: string) => `https://doi.org/${doi}`;
