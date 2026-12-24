import React, { FormEvent, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Bell, CheckCircle2, X } from "lucide-react";
import "../styles/EventReminderModal.css";

interface EventReminderModalProps {
  eventTitle: string;
  onClose: () => void;
}

interface ReminderFormData {
  fullName: string;
  email: string;
  phone: string;
  eventTitle: string;
  submittedAt: string;
}

interface ReminderFormErrors {
  fullName?: string;
  email?: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const saveReminderSignup = (data: ReminderFormData) => {
  const existingSignups = localStorage.getItem("cluecode-event-reminders");
  const signups: ReminderFormData[] = existingSignups
    ? JSON.parse(existingSignups)
    : [];

  signups.push(data);
  localStorage.setItem("cluecode-event-reminders", JSON.stringify(signups));
};

const EventReminderModal: React.FC<EventReminderModalProps> = ({
  eventTitle,
  onClose,
}) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<ReminderFormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.setTimeout(() => nameInputRef.current?.focus(), 80);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }

      if (event.key !== "Tab" || !modalRef.current) {
        return;
      }

      const focusableElements = modalRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!firstElement || !lastElement) {
        return;
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    if (!isSubmitted) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      onClose();
    }, 1800);

    return () => window.clearTimeout(timeoutId);
  }, [isSubmitted, onClose]);

  const validateForm = () => {
    const nextErrors: ReminderFormErrors = {};

    if (!fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }

    if (!email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!emailPattern.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    saveReminderSignup({
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      eventTitle,
      submittedAt: new Date().toISOString(),
    });

    setIsSubmitted(true);
  };

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <motion.div
      className="reminder-modal-backdrop"
      role="presentation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={handleBackdropClick}
    >
      <motion.div
        className="reminder-modal"
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reminder-modal-title"
        aria-describedby="reminder-modal-description"
        initial={{ opacity: 0, y: 36, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <button
          type="button"
          className="reminder-modal-close"
          aria-label="Close reminder signup"
          onClick={onClose}
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className="reminder-modal-icon" aria-hidden="true">
          {isSubmitted ? <CheckCircle2 size={28} /> : <Bell size={28} />}
        </div>

        <h2 id="reminder-modal-title">{eventTitle}</h2>
        <p id="reminder-modal-description">
          {isSubmitted
            ? "You're on the list! We'll notify you when this event begins."
            : "Get notified when this event goes live."}
        </p>

        {!isSubmitted && (
          <form className="reminder-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="reminder-name">Full Name</label>
            <input
              id="reminder-name"
              ref={nameInputRef}
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? "reminder-name-error" : undefined}
              autoComplete="name"
            />
            {errors.fullName && (
              <span className="reminder-error" id="reminder-name-error">
                {errors.fullName}
              </span>
            )}

            <label htmlFor="reminder-email">Email</label>
            <input
              id="reminder-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "reminder-email-error" : undefined}
              autoComplete="email"
            />
            {errors.email && (
              <span className="reminder-error" id="reminder-email-error">
                {errors.email}
              </span>
            )}

            <label htmlFor="reminder-phone">
              Phone number <span>(optional)</span>
            </label>
            <input
              id="reminder-phone"
              type="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              autoComplete="tel"
            />

            <button type="submit" className="reminder-submit">
              Notify Me
            </button>
          </form>
        )}
      </motion.div>
    </motion.div>
  );
};

export default EventReminderModal;
