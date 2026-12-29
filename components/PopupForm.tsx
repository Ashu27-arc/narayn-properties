"use client";

import { useState, useEffect, FormEvent } from "react";
import { X, CheckCircle2 } from "lucide-react";

type PopupFormProps = {
    open: boolean;
    onClose: () => void;
};

export default function PopupForm({ open, onClose }: PopupFormProps) {
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        if (!open) return;
        const handleKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKey);
        document.body.style.overflow = "hidden";
        return () => {
            window.removeEventListener("keydown", handleKey);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);

    if (!open) return null;

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
    };

    const handleClose = () => {
        setSubmitted(false);
        onClose();
    };

    return (
        <div
            className="popup-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-form-title"
            onClick={handleClose}
        >
            <div className="popup-card" onClick={(e) => e.stopPropagation()}>
                <button
                    type="button"
                    className="popup-close"
                    onClick={handleClose}
                    aria-label="Close popup"
                >
                    <X size={20} />
                </button>

                <span className="popup-eyebrow">NARAYN PROPERTIES</span>
                <h2 id="popup-form-title">Let&apos;s Talk</h2>
                <p className="popup-subtitle">
                    Share your requirements and our advisory team will get back to you.
                </p>

                {submitted ? (
                    <div className="popup-success">
                        <CheckCircle2 size={28} />
                        <div>
                            <strong>Thank you!</strong>
                            <p>We&apos;ve received your enquiry and will contact you soon.</p>
                        </div>
                    </div>
                ) : (
                    <form className="popup-form" onSubmit={handleSubmit}>
                        <label>
                            Full Name
                            <input type="text" required placeholder="Your name" />
                        </label>
                        <label>
                            Phone or Email
                            <input type="text" required placeholder="+91 98765 43210" />
                        </label>
                        <label>
                            Property Interest
                            <select defaultValue="Residential">
                                <option value="Residential">Residential</option>
                                <option value="Commercial">Commercial</option>
                                <option value="Advisory">Investment / Advisory</option>
                            </select>
                        </label>
                        <label>
                            Message
                            <textarea rows={3} placeholder="Preferred location, budget, or query..." />
                        </label>
                        <button type="submit" className="button button-dark popup-submit">
                            Send Enquiry
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
