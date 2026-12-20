import { useState } from "react";
import { focusRing } from "../ui/SiteLink.jsx";

// Sends to the existing endpoint; the server behind it is not in this repo.
const ENDPOINT = "https://zarekmusic.com/api/send-email";

const fieldLabel = "font-label text-label uppercase text-ink";
const fieldInput =
    "w-full border-0 border-b border-solid border-ink bg-transparent px-0 py-3 font-body text-[18px] leading-[26px] text-ink placeholder:text-ink/70 focus:border-amber focus:outline-none focus:ring-0";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        fullName: "",
        email: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionMessage, setSubmissionMessage] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Same checks as before. Names may now include accents (e.g. "Fernández").
        if (!/^[\p{L} '.-]{2,}$/u.test(formData.fullName.trim())) {
            setSubmissionMessage({
                type: "error",
                text: "Your name must be at least two letters long.",
            });
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
            setSubmissionMessage({
                type: "error",
                text: "Please enter a valid email address.",
            });
            return;
        }

        if (formData.message.length < 10) {
            setSubmissionMessage({
                type: "error",
                text: "Please enter a message of at least 10 characters.",
            });
            return;
        }

        setIsSubmitting(true);
        setSubmissionMessage(null);

        try {
            const response = await fetch(ENDPOINT, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => null);
                throw new Error(errorData?.message || `Error: ${response.status}`);
            }

            setFormData({ fullName: "", email: "", message: "" });
            setSubmissionMessage({
                type: "success",
                text: "Thanks, your message has been sent.",
            });
        } catch {
            setSubmissionMessage({
                type: "error",
                text: "Your message could not be sent. Please try again, or email zarekdj@gmail.com.",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            aria-busy={isSubmitting}
            noValidate
            className="flex w-full flex-col items-start gap-8"
        >
            <div className="flex w-full flex-col items-start gap-8 md:flex-row md:gap-6">
                <div className="flex w-full flex-col items-start gap-1">
                    <label htmlFor="fullName" className={fieldLabel}>
                        Name
                    </label>
                    <input
                        type="text"
                        name="fullName"
                        id="fullName"
                        autoComplete="name"
                        placeholder="Your name"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className={fieldInput}
                    />
                </div>
                <div className="flex w-full flex-col items-start gap-1">
                    <label htmlFor="email" className={fieldLabel}>
                        Email
                    </label>
                    <input
                        type="email"
                        name="email"
                        id="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className={fieldInput}
                    />
                </div>
            </div>
            <div className="flex w-full flex-col items-start gap-1">
                <label htmlFor="message" className={fieldLabel}>
                    Message
                </label>
                <textarea
                    name="message"
                    id="message"
                    rows={4}
                    placeholder="Dates, venue, what you have in mind…"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className={`${fieldInput} resize-none`}
                    data-lenis-prevent
                />
            </div>
            <div className="flex w-full flex-col items-start gap-4 md:flex-row md:items-center md:gap-6">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`flex flex-none items-center justify-center bg-ink px-8 py-4 font-body text-[15px] font-medium leading-[20px] text-ground transition-colors duration-200 hover:bg-amber hover:text-ink disabled:cursor-wait disabled:opacity-70 ${focusRing}`}
                >
                    {isSubmitting ? "Sending…" : "Send message"}
                </button>
                <p role="status" aria-live="polite" className="font-body text-body text-ink">
                    {submissionMessage && (
                        <span className={submissionMessage.type === "error" ? "text-[#a3310a]" : ""}>
                            {submissionMessage.text}
                        </span>
                    )}
                </p>
            </div>
        </form>
    );
}
