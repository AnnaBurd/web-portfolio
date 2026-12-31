import Magnetic from "../ui/Magnetic";
import { externalLinkProps } from "../ui/externalLink";
import contacts from "./Contacts";

const ContactsLinks = () => {
  return contacts.map((contact) => (
    <a
      key={contact.key}
      href={contact.href}
      aria-label={contact.label}
      {...externalLinkProps(contact.href)}
      data-umami-event={contact.event}
      className="transition-all duration-150 ease-in-out hover:text-[--color-btn-active]"
    >
      <Magnetic>{contact.icon}</Magnetic>
    </a>
  ));
};

export default ContactsLinks;
