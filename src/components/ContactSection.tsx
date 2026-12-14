import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, Mail, MapPin, MessageSquare, Phone } from 'lucide-react';
import { CONTACT_PLACEHOLDERS } from '../data/siteContent';
import {
  ProjectTypeOption,
  submitProjectEnquiry
} from '../services/enquiryService';
import './ContactSection.css';

gsap.registerPlugin(ScrollTrigger);

interface FormState {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  projectType: ProjectTypeOption;
  projectLocation: string;
  projectDescription: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

const INITIAL_FORM: FormState = {
  fullName: '',
  phoneNumber: '',
  emailAddress: '',
  projectType: 'Residential',
  projectLocation: '',
  projectDescription: ''
};

export const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedInfo, setSubmittedInfo] = useState<{
    referenceId: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact__reveal', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};

    if (values.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }

    const phoneDigits = values.phoneNumber.replace(/[^\d]/g, '');
    if (phoneDigits.length < 7 || phoneDigits.length > 15) {
      next.phoneNumber = 'Please enter a valid contact phone number.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.emailAddress.trim())) {
      next.emailAddress = 'Please enter a valid email address.';
    }

    if (values.projectLocation.trim().length < 2) {
      next.projectLocation = 'Please specify the city or site location.';
    }

    if (values.projectDescription.trim().length < 10) {
      next.projectDescription =
        'Please share a brief description of your space and execution requirements.';
    }

    return next;
  };

  const handleChange = (
    field: keyof FormState,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitProjectEnquiry({
        ...form,
        submittedAt: new Date().toISOString()
      });
      setSubmittedInfo({
        referenceId: result.referenceId,
        message: result.message
      });
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to submit enquiry right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="contact">
      <div className="container contact__grid">
        <div className="contact__info">
          <span className="eyebrow contact__reveal">PROJECT ENQUIRIES</span>
          <h2 className="heading-serif contact__heading contact__reveal">
            LET&apos;S BRING YOUR SPACE TO LIFE.
          </h2>
          <p className="contact__subtitle contact__reveal">
            Have a space waiting to be transformed? Let&apos;s discuss your next
            project.
          </p>

          <div className="contact__channels contact__reveal">
            <div className="contact__channel">
              <MessageSquare size={18} className="contact__channel-icon" />
              <div>
                <span className="contact__channel-label">WhatsApp Enquiry</span>
                <p className="contact__channel-value">
                  {CONTACT_PLACEHOLDERS.whatsappLabel}
                </p>
                <span className="contact__channel-note">
                  Direct WhatsApp link placeholder — ready for official business number.
                </span>
              </div>
            </div>

            <div className="contact__channel">
              <Phone size={18} className="contact__channel-icon" />
              <div>
                <span className="contact__channel-label">Phone</span>
                <p className="contact__channel-value">
                  {CONTACT_PLACEHOLDERS.phoneLabel}
                </p>
              </div>
            </div>

            <div className="contact__channel">
              <Mail size={18} className="contact__channel-icon" />
              <div>
                <span className="contact__channel-label">Email</span>
                <p className="contact__channel-value">
                  {CONTACT_PLACEHOLDERS.emailLabel}
                </p>
              </div>
            </div>

            <div className="contact__channel">
              <MapPin size={18} className="contact__channel-icon" />
              <div>
                <span className="contact__channel-label">Office Address</span>
                <p className="contact__channel-value">
                  {CONTACT_PLACEHOLDERS.addressLabel}
                </p>
              </div>
            </div>
          </div>

          <div className="contact__socials contact__reveal">
            <span className="contact__socials-label">SOCIAL CHANNELS (PLACEHOLDERS)</span>
            <div className="contact__socials-list">
              {CONTACT_PLACEHOLDERS.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="contact__social-link"
                  onClick={(e) => e.preventDefault()}
                  title={`${social.label} placeholder`}
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="contact__form-wrap contact__reveal">
          {submittedInfo ? (
            <div className="contact__success" role="status" aria-live="polite">
              <CheckCircle2 size={34} className="contact__success-icon" />
              <span className="eyebrow">ENQUIRY RECORDED</span>
              <h3 className="heading-serif contact__success-title">
                Thank You for Reaching Out.
              </h3>
              <p className="contact__success-msg">{submittedInfo.message}</p>
              <p className="contact__success-ref">
                Reference ID: <strong>{submittedInfo.referenceId}</strong>
              </p>
              <button
                type="button"
                className="btn btn--outline-dark"
                onClick={() => setSubmittedInfo(null)}
              >
                SUBMIT ANOTHER ENQUIRY
              </button>
            </div>
          ) : (
            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="fullName">Full Name *</label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={form.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && (
                    <span className="contact-form__error">{errors.fullName}</span>
                  )}
                </div>

                <div className="contact-form__field">
                  <label htmlFor="phoneNumber">Phone Number *</label>
                  <input
                    id="phoneNumber"
                    name="phoneNumber"
                    type="tel"
                    placeholder="Enter your phone number"
                    value={form.phoneNumber}
                    onChange={(e) => handleChange('phoneNumber', e.target.value)}
                    aria-invalid={Boolean(errors.phoneNumber)}
                  />
                  {errors.phoneNumber && (
                    <span className="contact-form__error">{errors.phoneNumber}</span>
                  )}
                </div>
              </div>

              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="emailAddress">Email Address *</label>
                  <input
                    id="emailAddress"
                    name="emailAddress"
                    type="email"
                    placeholder="you@domain.com"
                    value={form.emailAddress}
                    onChange={(e) => handleChange('emailAddress', e.target.value)}
                    aria-invalid={Boolean(errors.emailAddress)}
                  />
                  {errors.emailAddress && (
                    <span className="contact-form__error">{errors.emailAddress}</span>
                  )}
                </div>

                <div className="contact-form__field">
                  <label htmlFor="projectType">Project Type *</label>
                  <select
                    id="projectType"
                    name="projectType"
                    value={form.projectType}
                    onChange={(e) =>
                      handleChange(
                        'projectType',
                        e.target.value as ProjectTypeOption
                      )
                    }
                  >
                    <option value="Residential">Residential</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="contact-form__field">
                <label htmlFor="projectLocation">Project Location *</label>
                <input
                  id="projectLocation"
                  name="projectLocation"
                  type="text"
                  placeholder="City, locality, or site address"
                  value={form.projectLocation}
                  onChange={(e) => handleChange('projectLocation', e.target.value)}
                  aria-invalid={Boolean(errors.projectLocation)}
                />
                {errors.projectLocation && (
                  <span className="contact-form__error">
                    {errors.projectLocation}
                  </span>
                )}
              </div>

              <div className="contact-form__field">
                <label htmlFor="projectDescription">
                  Brief Project Description *
                </label>
                <textarea
                  id="projectDescription"
                  name="projectDescription"
                  rows={4}
                  placeholder="Share space type, approximate area, and execution scope..."
                  value={form.projectDescription}
                  onChange={(e) =>
                    handleChange('projectDescription', e.target.value)
                  }
                  aria-invalid={Boolean(errors.projectDescription)}
                />
                {errors.projectDescription && (
                  <span className="contact-form__error">
                    {errors.projectDescription}
                  </span>
                )}
              </div>

              {submitError && (
                <p className="contact-form__submit-error" role="alert">
                  {submitError}
                </p>
              )}

              <div className="contact-form__actions">
                <button
                  type="submit"
                  className="btn btn--primary-dark"
                  disabled={submitting}
                >
                  <span>
                    {submitting ? 'SUBMITTING ENQUIRY...' : 'DISCUSS YOUR PROJECT'}
                  </span>
                  <ArrowRight size={15} />
                </button>
                <span className="contact-form__note">
                  Backend-ready integration via <code>submitProjectEnquiry</code>.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
