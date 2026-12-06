import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import emailjs from '@emailjs/browser';
import Button from '../Button/Button';
import Icon from '../Icon/Icon';
import { formMessages, serviceOptions } from '../../datas/contactData';
import './ContactForm.css';

// EmailJS keys come from environment variables (.env.local) — never hard-coded
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const initialValues = { name: '', email: '', service: '', message: '' };

// Returns an object with an error message for each invalid field
function validate(values) {
  const errors = {};
  const name = values.name.trim();
  const email = values.email.trim();

  if (!name) errors.name = formMessages.required;
  else if (name.length < 2) errors.name = formMessages.nameShort;

  if (!email) errors.email = formMessages.required;
  else if (!EMAIL_PATTERN.test(email)) errors.email = formMessages.emailInvalid;

  return errors;
}

function ContactForm() {
  const formRef = useRef(null);
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const errors = validate(values);
  const showError = (field) => touched[field] && errors[field];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    if (status === 'error') setStatus('idle');
  };

  const handleBlur = (event) => {
    setTouched((current) => ({ ...current, [event.target.name]: true }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setTouched({ name: true, email: true });

    // Focus the first invalid field so keyboard and screen reader users know where to go
    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      formRef.current?.elements[firstInvalid]?.focus();
      return;
    }

    setStatus('sending');

    try {
      if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
        throw new Error('EmailJS is not configured yet. Add the keys to .env.local.');
      }

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: values.name.trim(),
          reply_to: values.email.trim(),
          service: values.service || 'Not specified',
          message: values.message.trim() || '—',
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      setStatus('success');
      setValues(initialValues);
      setTouched({});
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('error');
    }
  };

  const resetForm = () => setStatus('idle');

  const isSending = status === 'sending';

  return (
    <div className="contact-form">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'success' ? (
          <motion.div
            key="success"
            className="contact-form__success"
            role="status"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <span className="contact-form__success-icon" aria-hidden="true">
              <Icon name="check" />
            </span>
            <h3 className="contact-form__success-title">{formMessages.successTitle}</h3>
            <p>{formMessages.successText}</p>
            <Button variant="dark" onClick={resetForm}>
              {formMessages.successReset}
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            className="contact-form__form"
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="contact-form__row">
              <div className={`contact-form__field ${showError('name') ? 'is-invalid' : ''}`.trim()}>
                <label htmlFor="contact-name">
                  Your name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Jane Smith"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  aria-invalid={Boolean(showError('name'))}
                  aria-describedby={showError('name') ? 'contact-name-error' : undefined}
                />
                {showError('name') && (
                  <p className="contact-form__error" id="contact-name-error">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className={`contact-form__field ${showError('email') ? 'is-invalid' : ''}`.trim()}>
                <label htmlFor="contact-email">
                  Your email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  placeholder="jane@brand.com"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                  aria-invalid={Boolean(showError('email'))}
                  aria-describedby={showError('email') ? 'contact-email-error' : undefined}
                />
                {showError('email') && (
                  <p className="contact-form__error" id="contact-email-error">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="contact-form__field">
              <label htmlFor="contact-service">What are you interested in?</label>
              <div className="contact-form__select">
                <select id="contact-service" name="service" value={values.service} onChange={handleChange}>
                  {serviceOptions.map((option) => (
                    <option key={option.label} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <Icon name="arrow-down" className="contact-form__select-icon" />
              </div>
            </div>

            <div className="contact-form__field">
              <label htmlFor="contact-message">Tell us more</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Your idea, your goals, your timeline…"
                value={values.message}
                onChange={handleChange}
              />
            </div>

            <div className="contact-form__footer">
              <p className="contact-form__note">* Required fields</p>
              <Button type="submit" icon={isSending ? undefined : 'arrow-right'} disabled={isSending}>
                {isSending && <span className="contact-form__spinner" aria-hidden="true" />}
                {isSending ? formMessages.sending : formMessages.submit}
              </Button>
            </div>

            <div aria-live="polite">
              {status === 'error' && (
                <p className="contact-form__alert" role="alert">
                  {formMessages.error}
                </p>
              )}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ContactForm;
