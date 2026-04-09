import { FormEvent, useState } from "react";
import { API_BASE_URL } from "../lib/api";

type ContactFormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
};

const initialForm: ContactFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  message: "",
};

function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "success" | "error">("idle");
  const [submitMessage, setSubmitMessage] = useState("");

  const updateField = (field: keyof ContactFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitState("idle");
    setSubmitMessage("");
    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/contact-messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const responseJson = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(responseJson?.error || "Failed to submit your message.");
      }

      setFormData(initialForm);
      setSubmitState("success");
      setSubmitMessage("Thanks! Your message has been received.");
    } catch (error) {
      setSubmitState("error");
      setSubmitMessage(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex gap-5 mb-5 w-full">
        <input
          className="placeholder:text-[#c99289] text-[#c99289] p-4 w-1/2 text-md border border-[#7d5048] rounded-xl focus:ring-2 focus:ring-amber-600 focus:outline-none"
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={(event) => updateField("firstName", event.target.value)}
          placeholder="First Name*"
          required
        />
        <input
          className="placeholder:text-[#c99289] text-[#c99289] p-4 w-1/2 text-md border border-[#7d5048] rounded-xl focus:ring-2 focus:ring-amber-600 focus:outline-none"
          type="text"
          name="lastName"
          value={formData.lastName}
          onChange={(event) => updateField("lastName", event.target.value)}
          placeholder="Last Name*"
          required
        />
      </div>
      <div className="flex gap-5 mb-5 w-full">
        <input
          className="placeholder:text-[#c99289] text-[#c99289] p-4 w-1/2 text-md border border-[#7d5048] rounded-xl focus:ring-2 focus:ring-amber-600 focus:outline-none"
          type="email"
          name="email"
          value={formData.email}
          onChange={(event) => updateField("email", event.target.value)}
          placeholder="Email Address*"
          required
        />
        <input
          className="placeholder:text-[#c99289] text-[#c99289] p-4 w-1/2 text-md border border-[#7d5048] rounded-xl focus:ring-2 focus:ring-amber-600 focus:outline-none"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={(event) => updateField("phone", event.target.value)}
          placeholder="Phone Number*"
          required
        />
      </div>
      <div className="mb-5 w-full">
        <textarea
          className="placeholder:text-[#c99289] text-[#c99289] p-4 text-md h-32 text-start border border-[#7d5048] rounded-2xl w-full focus:outline-none focus:ring-amber-600 focus:ring-2"
          name="message"
          value={formData.message}
          onChange={(event) => updateField("message", event.target.value)}
          placeholder="Message*"
          required
        />
      </div>
      {submitState !== "idle" && (
        <p className={`text-center mb-4 ${submitState === "success" ? "text-green-300" : "text-red-300"}`}>
          {submitMessage}
        </p>
      )}
      <div className="flex justify-center cursor-pointer">
        <button
          className="relative bg-gradient-to-r from-button1 to-button2 rounded-3xl overflow-hidden group disabled:opacity-70"
          type="submit"
          disabled={isSubmitting}
        >
          <div className="translate-y-12 group-hover:scale-125 scale-100 group-hover:-translate-y-12 transition-all duration-500 delay-200 ease-in">
            <div className="absolute top-0 left-[50%] -translate-x-[50%] h-32 w-32 rounded-full bg-transparent border-[#FBACD2] border-8 flex items-center justify-center opacity-80">
              <div className="bg-transparent h-28 w-28 border-8 border-[#7C614E] rounded-full opacity-80"></div>
            </div>
          </div>

          <span className="block rounded-3xl text-black uppercase font-semibold bg-big px-9 py-3">
            {isSubmitting ? "Submitting..." : "Submit"}
          </span>
        </button>
      </div>
    </form>
  );
}

export default ContactForm;
