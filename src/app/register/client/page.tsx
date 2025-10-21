import RegistrationForm from "@/components/RegistrationForm";

export default function ClientRegister() {
  return (
    <RegistrationForm
      title="Client Registration"
      fields={[
        { label: "Company Name", name: "companyName" },
        { label: "Contact Person", name: "contactPerson" },
        { label: "Email", name: "email", type: "email" },
        { label: "Phone", name: "phone", type: "tel" },
        { label: "Country", name: "country" },
      ]}
    />
  );
}
