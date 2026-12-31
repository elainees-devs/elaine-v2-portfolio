import { Mail, MapPin, ArrowUpRight } from "lucide-react";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "your-email@example.com",
    href: "mailto:your-email@example.com",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Nairobi, Kenya",
    href: "#",
  },
];

export default function ContactDetails() {
  return (
    <div className="space-y-6">
      {contactDetails.map((item) => {
        const Icon = item.icon;

        return (
          <a
            key={item.label}
            href={item.href}
            className="group flex items-center gap-4"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-200 transition-colors group-hover:bg-black group-hover:text-white dark:border-gray-800 dark:group-hover:bg-white dark:group-hover:text-black">
              <Icon size={20} />
            </div>

            <div>
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="mt-1 font-medium">{item.value}</p>
            </div>

            <ArrowUpRight
              size={18}
              className="ml-auto text-gray-400 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        );
      })}
    </div>
  );
}