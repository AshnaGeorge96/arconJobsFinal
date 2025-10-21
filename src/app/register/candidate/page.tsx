import RegistrationForm from "@/components/RegistrationForm";

export default function CandidateRegister() {
  return (
    <RegistrationForm
      title="Candidate Registration"
      fields={[
        { label: "Full Name", name: "fullName" },
        { label: "Email", name: "email", type: "email" },
        { label: "Phone", name: "phone", type: "tel" },
        { label: "Country", name: "country" },
        { label: "Preferred Role", name: "preferredRole" },
      ]}
      accent="#561530"
    />
  );
}
