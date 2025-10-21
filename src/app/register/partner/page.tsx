import RegistrationForm from "@/components/RegistrationForm";

export default function PartnerRegister() {
  return (
    <RegistrationForm
      title="Partner Registration"
      fields={[
        { label: "Business Name", name: "businessName" },
        { label: "Contact Person", name: "contactPerson" },
        { label: "Email", name: "email", type: "email" },
        { label: "Phone", name: "phone", type: "tel" },
        { label: "Region of Operation", name: "region" },
      ]}
      accent="#a83264"
    />
  );
}
