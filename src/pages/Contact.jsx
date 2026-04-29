import React, { useState } from 'react';
import { motion } from '@/lib/motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { CheckCircle, Clock, ExternalLink, FileText, Mail, MapPin, Navigation, Paperclip, Phone, Send, ShieldCheck, UploadCloud, X } from 'lucide-react';
import { SITE } from '@/lib/site';

const contactInfo = [
  { icon: Phone, label: 'Phone', value: SITE.phone, href: `tel:${SITE.phone}` },
  { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Phone, label: 'Fax', value: SITE.fax, href: null },
  { icon: Clock, label: 'Quick-Turn Service', value: 'Express shipping available', href: null },
];

const initialFormData = {
  name: '',
  email: '',
  company: '',
  phone: '',
  material: '',
  quantity: '',
  deadline: '',
  message: '',
};

const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024;
const ALLOWED_ATTACHMENT_EXTENSIONS = new Set(['pdf', 'dxf', 'dwg', 'png', 'jpg', 'jpeg', 'svg']);
const ALLOWED_ATTACHMENT_TYPES = new Set([
  'application/pdf',
  'image/png',
  'image/jpeg',
  'image/svg+xml',
  'application/acad',
  'application/dxf',
  'application/x-acad',
  'application/x-dxf',
  'drawing/dxf',
]);

const fieldLimits = {
  name: 120,
  email: 160,
  company: 160,
  phone: 40,
  material: 120,
  quantity: 80,
  deadline: 120,
  message: 2000,
};

const contactBackend = {
  async uploadFile(file) {
    const uploadFile = globalThis.__B44_DB__?.integrations?.Core?.UploadFile;

    if (typeof uploadFile !== 'function') {
      throw new Error('Contact upload integration is unavailable.');
    }

    const result = await uploadFile({ file });
    return typeof result?.file_url === 'string' ? result.file_url : '';
  },
  async createSubmission(payload) {
    const create = globalThis.__B44_DB__?.entities?.ContactSubmission?.create;

    if (typeof create !== 'function') {
      throw new Error('Contact submission integration is unavailable.');
    }

    return create(payload);
  },
  async sendEmail(payload) {
    const core = globalThis.__B44_DB__?.integrations?.Core;
    const sendEmail = core?.SendEmail || core?.sendEmail || core?.Email?.send;

    if (typeof sendEmail !== 'function') {
      throw new Error('Contact email integration is unavailable.');
    }

    return sendEmail(payload);
  },
};

function cleanText(value, maxLength) {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

function cleanMessage(value) {
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, fieldLimits.message);
}

function getFileExtension(fileName) {
  return fileName.split('.').pop()?.toLowerCase() || '';
}

function getAttachmentError(file) {
  if (!file) return '';

  const extension = getFileExtension(file.name);
  const hasAllowedExtension = ALLOWED_ATTACHMENT_EXTENSIONS.has(extension);
  const hasAllowedType = !file.type || ALLOWED_ATTACHMENT_TYPES.has(file.type);

  if (!hasAllowedExtension || !hasAllowedType) {
    return 'Please attach a PDF, DXF, DWG, PNG, JPG, or SVG file.';
  }

  if (file.size > MAX_ATTACHMENT_BYTES) {
    return 'Please keep attachments under 10 MB.';
  }

  return '';
}

function generateCaptcha() {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  return { a, b, answer: a + b };
}

function buildEmailContent(form, fileUrl, attachmentName) {
  const attachmentLine = fileUrl
    ? fileUrl
    : attachmentName
      ? `${attachmentName} (please attach this file manually if using the email fallback)`
      : 'None';
  const subject = `RFQ from ${form.name}${form.company ? ` - ${form.company}` : ''}`;
  const body = [
    'New quote request from everreadypin.com',
    '',
    `Name: ${form.name}`,
    `Email: ${form.email}`,
    `Company: ${form.company || 'N/A'}`,
    `Phone: ${form.phone || 'N/A'}`,
    '',
    `Material / Steel Grade: ${form.material || 'N/A'}`,
    `Quantity: ${form.quantity || 'N/A'}`,
    `Required Deadline: ${form.deadline || 'N/A'}`,
    '',
    'Project Details:',
    form.message,
    '',
    `Attachment: ${attachmentLine}`,
  ].join('\n');

  return { subject, body };
}

function buildMailtoUrl(subject, body) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactPage() {
  const [formData, setFormData] = useState(initialFormData);
  const [attachment, setAttachment] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [captcha, setCaptcha] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaError, setCaptchaError] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [attachmentError, setAttachmentError] = useState('');
  const [emailFallbackHref, setEmailFallbackHref] = useState('');

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    const error = getAttachmentError(file);

    if (error) {
      setAttachment(null);
      setAttachmentError(error);
      event.target.value = '';
      return;
    }

    setAttachment(file || null);
    setAttachmentError('');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (Number.parseInt(captchaInput, 10) !== captcha.answer) {
      setCaptchaError(true);
      setCaptcha(generateCaptcha());
      setCaptchaInput('');
      return;
    }

    setCaptchaError(false);
    setSubmitError('');
    setEmailFallbackHref('');
    setIsSubmitting(true);

    try {
      const sanitizedForm = {
        name: cleanText(formData.name, fieldLimits.name),
        email: cleanText(formData.email, fieldLimits.email),
        company: cleanText(formData.company, fieldLimits.company),
        phone: cleanText(formData.phone, fieldLimits.phone),
        material: cleanText(formData.material, fieldLimits.material),
        quantity: cleanText(formData.quantity, fieldLimits.quantity),
        deadline: cleanText(formData.deadline, fieldLimits.deadline),
        message: cleanMessage(formData.message),
      };

      if (!sanitizedForm.name || !sanitizedForm.email || !sanitizedForm.message) {
        setSubmitError('Please complete the required fields before sending.');
        return;
      }

      const attachmentValidationError = getAttachmentError(attachment);

      if (attachmentValidationError) {
        setAttachmentError(attachmentValidationError);
        return;
      }

      let fileUrl = null;
      const attachmentName = attachment?.name || '';

      if (attachment) {
        try {
          fileUrl = await contactBackend.uploadFile(attachment);
        } catch {
          fileUrl = null;
        }
      }

      const emailContent = buildEmailContent(sanitizedForm, fileUrl, attachmentName);
      let emailSent = false;
      let submissionSaved = false;

      try {
        await contactBackend.sendEmail({
          to: SITE.email,
          subject: emailContent.subject,
          body: emailContent.body,
          reply_to: sanitizedForm.email,
        });
        emailSent = true;
      } catch {
        emailSent = false;
      }

      try {
        await contactBackend.createSubmission({
          name: sanitizedForm.name,
          email: sanitizedForm.email,
          company: sanitizedForm.company,
          phone: sanitizedForm.phone,
          message: `Material: ${sanitizedForm.material || 'N/A'}\nQuantity: ${sanitizedForm.quantity || 'N/A'}\nDeadline: ${sanitizedForm.deadline || 'N/A'}\n\n${sanitizedForm.message}`,
          attachment_url: fileUrl || '',
          recipient_email: SITE.email,
          email_subject: emailContent.subject,
          email_sent: emailSent,
          status: 'new',
        });
        submissionSaved = true;
      } catch {
        submissionSaved = false;
      }

      if (!emailSent) {
        setEmailFallbackHref(buildMailtoUrl(emailContent.subject, emailContent.body));
      }

      setSubmitted(true);
      setFormData(initialFormData);
      setAttachment(null);
      setAttachmentError('');
      setCaptcha(generateCaptcha());
      setCaptchaInput('');
    } catch {
      setSubmitError('We could not send your request right now. Please try again or call us directly.');
      setCaptcha(generateCaptcha());
      setCaptchaInput('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    const limit = fieldLimits[name] || 500;

    setFormData((current) => ({ ...current, [name]: value.slice(0, limit) }));
  };

  return (
    <div className="brand-page pt-24">
      <div className="relative overflow-hidden py-24 md:py-28">
        <div className="absolute inset-0">
          <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-[#9b0b10]/10 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="brand-chip mb-6">Get In Touch</span>
            <h1 className="text-5xl font-light tracking-tight text-white md:text-7xl">
              Request a <span className="bg-gradient-to-r from-[#d46d71] to-[#f0d6d7] bg-clip-text font-semibold text-transparent">Quote</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg font-light text-slate-400">
              Share your print, quantities, material callouts, and deadline. We will come back quickly with lead time and pricing guidance.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 pb-36 lg:px-8">
        <div className="brand-section grid gap-14 lg:grid-cols-5 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8 lg:col-span-2"
          >
            <div className="brand-panel rounded-[2rem] p-8">
              <h3 className="mb-6 text-2xl font-semibold text-white">Contact Information</h3>
              <div className="space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-800">
                      <item.icon className="h-5 w-5 text-red-400" />
                    </div>
                    <div>
                      <p className="mb-1 text-sm text-slate-500">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="font-medium text-white transition-colors hover:text-red-400">{item.value}</a>
                      ) : (
                        <p className="font-medium text-white">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="brand-panel rounded-[2rem] p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-500/15">
                  <ShieldCheck className="h-5 w-5 text-red-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Quick-Turn Delivery</h4>
                  <p className="mt-2 text-sm text-slate-400">
                    Fast turnaround is part of the process. Include your deadline and we will frame the quote around it.
                  </p>
                </div>
              </div>
            </div>

            <div className="brand-panel overflow-hidden rounded-[2rem]">
              <div className="p-6">
                <div className="mb-5 flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-red-500/15">
                    <MapPin className="h-5 w-5 text-red-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white">Visit Our Facility</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      5560 International Drive<br />
                      Rockford, IL 61109
                    </p>
                  </div>
                </div>
                <a
                  href={SITE.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-red-500/30 hover:bg-red-500/10"
                >
                  Get Directions
                  <Navigation className="h-4 w-4 text-red-300" />
                </a>
              </div>
              <div className="relative h-72 border-t border-white/8 bg-slate-900">
                <iframe
                  title="Ever Ready Pin location map"
                  src={SITE.mapEmbedUrl}
                  className="h-full w-full border-0 grayscale invert-[0.92] hue-rotate-180"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="brand-panel rounded-[2rem] border border-slate-800 p-8 md:p-10">
              {submitted ? (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-16 text-center">
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-green-500/20">
                    <CheckCircle className="h-8 w-8 text-green-400" />
                  </div>
                  <h3 className="mb-2 text-2xl font-semibold text-white">Message Sent</h3>
                  <p className="mx-auto max-w-sm text-slate-400">
                    {emailFallbackHref
                      ? `Tap the email button below to send this request to ${SITE.email}.`
                      : `We'll get back to you within 24 hours. For urgent work, call ${SITE.phone}.`}
                  </p>
                  {emailFallbackHref && (
                    <a
                      href={emailFallbackHref}
                      className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-100 transition-colors hover:bg-red-500/20"
                    >
                      Send email copy to {SITE.email}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </motion.div>
              ) : (
                <>
                  {submitError && (
                    <div className="mb-6 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                      {submitError}
                    </div>
                  )}

                  <div className="mb-8 rounded-3xl border border-white/8 bg-black/15 p-4 md:p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-500/15">
                        <Mail className="h-4 w-4 text-red-300" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">Your Contact</h3>
                        <p className="text-xs text-slate-500">Required fields help us respond fast.</p>
                      </div>
                    </div>
                    <div className="grid gap-5 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-slate-300">Full Name *</Label>
                        <Input id="name" name="name" value={formData.name} onChange={handleChange} required maxLength={fieldLimits.name} autoComplete="name" placeholder="John Smith" className="h-12 rounded-2xl border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus:border-red-500" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-slate-300">Email Address *</Label>
                        <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required maxLength={fieldLimits.email} autoComplete="email" placeholder="john@company.com" className="h-12 rounded-2xl border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus:border-red-500" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="company" className="text-slate-300">Company</Label>
                        <Input id="company" name="company" value={formData.company} onChange={handleChange} maxLength={fieldLimits.company} autoComplete="organization" placeholder="Your Company Inc." className="h-12 rounded-2xl border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus:border-red-500" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-slate-300">Phone Number</Label>
                        <Input id="phone" name="phone" value={formData.phone} onChange={handleChange} maxLength={fieldLimits.phone} autoComplete="tel" placeholder="(555) 123-4567" className="h-12 rounded-2xl border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus:border-red-500" />
                      </div>
                    </div>
                  </div>

                  <div className="mb-8 rounded-3xl border border-white/8 bg-black/15 p-4 md:p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-500/15">
                        <FileText className="h-4 w-4 text-red-300" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">Part Details</h3>
                        <p className="text-xs text-slate-500">Add the specs you have now. We can fill gaps by phone.</p>
                      </div>
                    </div>
                    <div className="mb-5 grid gap-5 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="material" className="text-slate-300">Material / Steel Grade</Label>
                        <Input id="material" name="material" value={formData.material} onChange={handleChange} maxLength={fieldLimits.material} placeholder="e.g. M2 HSS, D2, Carbide" className="h-12 rounded-2xl border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus:border-red-500" />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="quantity" className="text-slate-300">Quantity</Label>
                        <Input id="quantity" name="quantity" value={formData.quantity} onChange={handleChange} maxLength={fieldLimits.quantity} placeholder="e.g. 500 pieces" className="h-12 rounded-2xl border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus:border-red-500" />
                      </div>
                    </div>
                    <div className="mb-5 space-y-2">
                      <Label htmlFor="deadline" className="text-slate-300">Required Deadline</Label>
                      <Input id="deadline" name="deadline" value={formData.deadline} onChange={handleChange} maxLength={fieldLimits.deadline} placeholder="e.g. 2 weeks, ASAP, March 15" className="h-12 rounded-2xl border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus:border-red-500" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-slate-300">Project Details *</Label>
                      <Textarea id="message" name="message" value={formData.message} onChange={handleChange} required rows={6} maxLength={fieldLimits.message} placeholder="Describe your requirements including quantities, materials, tolerances, and special specifications..." className="resize-none rounded-2xl border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus:border-red-500" />
                    </div>
                  </div>

                  <div className="mb-8 rounded-3xl border border-white/8 bg-black/15 p-4 md:p-6">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-500/15">
                        <UploadCloud className="h-4 w-4 text-red-300" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">Drawing Upload</h3>
                        <p className="text-xs text-slate-500">PDF, DXF, DWG, PNG, JPG, or SVG up to 10 MB.</p>
                      </div>
                    </div>
                    {attachment ? (
                      <div className="flex items-center gap-3 rounded-2xl border border-red-500/20 bg-red-500/10 px-4 py-4">
                        <Paperclip className="h-4 w-4 shrink-0 text-red-400" />
                        <span className="flex-1 truncate text-sm text-slate-300">{attachment.name}</span>
                        <button type="button" onClick={() => {
                          setAttachment(null);
                          setAttachmentError('');
                        }} className="text-slate-500 transition-colors hover:text-red-400" aria-label="Remove attachment">
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="group flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-slate-600 bg-slate-800/80 px-4 py-7 text-center transition-colors hover:border-red-500/50">
                        <UploadCloud className="h-7 w-7 text-slate-500 transition-colors group-hover:text-red-400" />
                        <span className="text-sm font-medium text-slate-300">Tap to attach a print or drawing</span>
                        <span className="text-xs text-slate-500">Accepted files: PDF, DXF, DWG, PNG, JPG, SVG</span>
                        <input type="file" className="hidden" accept=".pdf,.dxf,.dwg,.png,.jpg,.jpeg,.svg,application/pdf,image/png,image/jpeg,image/svg+xml" onChange={handleFileChange} />
                      </label>
                    )}
                    {attachmentError && <p className="mt-2 text-xs text-red-400">{attachmentError}</p>}
                  </div>

                  <div className="mb-6 rounded-3xl border border-white/8 bg-black/15 p-4 md:p-6">
                    <Label className="mb-2 block text-slate-300">
                      Spam Check: What is {captcha.a} + {captcha.b}? *
                    </Label>
                    <Input
                      type="number"
                      value={captchaInput}
                      onChange={(event) => {
                        setCaptchaInput(event.target.value);
                        setCaptchaError(false);
                      }}
                      placeholder="Your answer"
                      required
                      className={`h-12 w-40 rounded-2xl border-slate-700 bg-slate-800 text-white placeholder:text-slate-500 focus:border-red-500 ${captchaError ? 'border-red-500' : ''}`}
                    />
                    {captchaError && <p className="mt-1 text-xs text-red-400">Incorrect answer, please try again.</p>}
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-2xl bg-gradient-to-r from-red-600 to-black py-7 text-base font-semibold text-white shadow-lg shadow-red-500/25 hover:from-red-500 hover:to-red-900"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        Send Message <Send className="h-4 w-4" />
                      </span>
                    )}
                  </Button>
                </>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
