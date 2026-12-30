import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  ChefHat,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Phone,
  Mail,
  MapPin,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import PrimaryButton from '../components/PrimaryButton';
import CustomSelect from '../components/CustomSelect';
import {
  BRAND,
  ORGANIZATION_SERVICES,
  PARTNER_CATEGORIES,
} from '../data/mealzoContent';
import { useReducedMotion } from '../hooks/useMediaQuery';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d\s()-]{7,20}$/;

const INITIAL_ORG = {
  name: '',
  organization: '',
  email: '',
  phone: '',
  location: '',
  service: ORGANIZATION_SERVICES[0],
  headcount: '',
  description: '',
};

const INITIAL_PARTNER = {
  contactPerson: '',
  businessName: '',
  category: PARTNER_CATEGORIES[0],
  email: '',
  phone: '',
  location: '',
  serviceAreas: '',
  description: '',
};

function FieldError({ message, id }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-1.5 text-xs text-[#E87525] font-medium">
      {message}
    </p>
  );
}

export default function Contact({
  activeTab = 'organization',
  onTabChange,
  preselectedService,
  preselectedNote,
}) {
  const [orgForm, setOrgForm] = useState(INITIAL_ORG);
  const [partnerForm, setPartnerForm] = useState(INITIAL_PARTNER);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: 'idle', message: '', refId: '' });
  const [prevService, setPrevService] = useState(preselectedService);
  const [prevNote, setPrevNote] = useState(preselectedNote);
  const reducedMotion = useReducedMotion();

  if (preselectedService !== prevService) {
    setPrevService(preselectedService);
    if (preselectedService) {
      const matched =
        ORGANIZATION_SERVICES.find((s) =>
          preselectedService.toLowerCase().includes(s.toLowerCase().split(' ')[0])
        ) || ORGANIZATION_SERVICES[0];
      setOrgForm((prev) => ({ ...prev, service: matched }));
    }
  }

  if (preselectedNote !== prevNote) {
    setPrevNote(preselectedNote);
    if (preselectedNote) {
      setOrgForm((prev) => ({
        ...prev,
        description: prev.description || `Interested in dining solutions for ${preselectedNote}.`,
      }));
    }
  }

  const switchTab = (tab) => {
    onTabChange?.(tab);
    setErrors({});
    setStatus({ state: 'idle', message: '', refId: '' });
  };

  const validate = () => {
    const nextErrors = {};
    if (activeTab === 'organization') {
      if (orgForm.name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
      if (orgForm.organization.trim().length < 2)
        nextErrors.organization = 'Please enter your company or organization name.';
      if (!EMAIL_RE.test(orgForm.email.trim()))
        nextErrors.email = 'Please enter a valid work email.';
      if (!PHONE_RE.test(orgForm.phone.trim()))
        nextErrors.phone = 'Please enter a valid phone number.';
      if (orgForm.location.trim().length < 2)
        nextErrors.location = 'Please specify your city or campus location.';
      if (!orgForm.service) nextErrors.service = 'Please select a required service.';
      if (!orgForm.headcount.trim())
        nextErrors.headcount = 'Please provide an approximate headcount.';
      if (orgForm.description.trim().length < 10)
        nextErrors.description = 'Please share a brief overview of your requirement (min 10 chars).';
    } else {
      if (partnerForm.contactPerson.trim().length < 2)
        nextErrors.contactPerson = 'Please enter the contact person name.';
      if (partnerForm.businessName.trim().length < 2)
        nextErrors.businessName = 'Please enter your kitchen or brand name.';
      if (!partnerForm.category)
        nextErrors.category = 'Please choose your business category.';
      if (!EMAIL_RE.test(partnerForm.email.trim()))
        nextErrors.email = 'Please enter a valid email address.';
      if (!PHONE_RE.test(partnerForm.phone.trim()))
        nextErrors.phone = 'Please enter a valid phone number.';
      if (partnerForm.location.trim().length < 2)
        nextErrors.location = 'Please enter your primary kitchen location.';
      if (partnerForm.serviceAreas.trim().length < 2)
        nextErrors.serviceAreas = 'Please list the areas or zones you can serve.';
      if (partnerForm.description.trim().length < 10)
        nextErrors.description = 'Please describe your culinary specialties and capacity (min 10 chars).';
    }
    return nextErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        state: 'error',
        message: 'Please correct the highlighted fields before submitting.',
        refId: '',
      });
      return;
    }

    setErrors({});
    setStatus({ state: 'submitting', message: '', refId: '' });

    const payload =
      activeTab === 'organization'
        ? { type: 'organization', ...orgForm }
        : { type: 'partner', ...partnerForm };

    try {
      const response = await fetch(BRAND.enquiryEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || data.ok === false) {
        if (data.errors) setErrors(data.errors);
        setStatus({
          state: 'error',
          message:
            data.message ||
            'The enquiry service returned an error. Please email info@mealzofnb.com or call 9840500715 directly.',
          refId: '',
        });
        return;
      }

      setStatus({
        state: 'success',
        message:
          data.message ||
          'Thank you. Your enquiry has been received by the Mealzo coordination desk.',
        refId: data.referenceId || '',
      });

      if (activeTab === 'organization') setOrgForm(INITIAL_ORG);
      else setPartnerForm(INITIAL_PARTNER);
    } catch {
      setStatus({
        state: 'error',
        message:
          'Unable to reach the enquiry endpoint right now. Please connect directly at info@mealzofnb.com or +91 98405 00715.',
        refId: '',
      });
    }
  };

  const inputBase =
    'w-full rounded-xl bg-[#101211]/70 border border-[#C8A45D]/28 px-4 py-3 text-sm text-[#F6F1E8] placeholder:text-[#F6F1E8]/38 focus:outline-none focus:border-[#E8D6AB] focus:ring-1 focus:ring-[#E8D6AB]/50 transition-colors';
  const labelBase =
    'block text-[11px] font-semibold tracking-[0.18em] uppercase text-[#E8D6AB]/85 mb-2';

  return (
    <section
      id="contact"
      className="relative bg-[#F6F1E8] text-[#101211] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Left Editorial Contact Summary */}
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Enquire & Connect"
            title="Start a Tailored Food Conversation."
            description="Whether you are planning daily meals for a corporate campus or onboarding your culinary brand into our vetted partner network, our desk responds with clarity and speed."
            tone="ivory"
          />

          <div className="mt-10 space-y-5 border-t border-[#C8A45D]/35 pt-8">
            <a
              href={BRAND.phoneHref}
              className="flex items-center gap-4 group text-[#101211] hover:text-[#8F6C2B] transition-colors"
            >
              <span className="w-11 h-11 rounded-full bg-[#101211] text-[#E8D6AB] flex items-center justify-center border border-[#C8A45D]/50 shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#8F6C2B] font-semibold">
                  Direct Coordination Line
                </p>
                <p className="text-base font-semibold">{BRAND.phone}</p>
              </div>
            </a>

            <a
              href={`mailto:${BRAND.email}`}
              className="flex items-center gap-4 group text-[#101211] hover:text-[#8F6C2B] transition-colors"
            >
              <span className="w-11 h-11 rounded-full bg-[#101211] text-[#E8D6AB] flex items-center justify-center border border-[#C8A45D]/50 shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#8F6C2B] font-semibold">
                  Official Email
                </p>
                <p className="text-base font-semibold">{BRAND.email}</p>
              </div>
            </a>

            <div className="flex items-center gap-4">
              <span className="w-11 h-11 rounded-full bg-[#092B24] text-[#E8D6AB] flex items-center justify-center border border-[#C8A45D]/50 shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#8F6C2B] font-semibold">
                  Operations &amp; Reach
                </p>
                <p className="text-sm font-medium text-[#171A18]">
                  Operating from {BRAND.location} • Serving {BRAND.serviceArea}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Dual-Journey Form Container */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl bg-[#171A18] text-[#F6F1E8] border border-[#C8A45D]/40 p-6 sm:p-10 shadow-[0_32px_80px_rgba(16,18,17,0.22)]">
            {/* Segmented Journey Selector */}
            <div
              className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-1.5 rounded-2xl bg-[#101211] border border-[#C8A45D]/25 mb-8"
              role="tablist"
              aria-label="Enquiry form type"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'organization'}
                onClick={() => switchTab('organization')}
                className={`relative flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-xs font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                  activeTab === 'organization'
                    ? 'text-[#101211]'
                    : 'text-[#F6F1E8]/70 hover:text-[#E8D6AB]'
                }`}
              >
                {activeTab === 'organization' && (
                  <motion.span
                    layoutId="contact-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#C8A45D] to-[#E8D6AB] shadow-md"
                  />
                )}
                <Building2 className="relative z-10 w-4 h-4" />
                <span className="relative z-10">Organization Enquiry</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'partner'}
                onClick={() => switchTab('partner')}
                className={`relative flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl text-xs font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer ${
                  activeTab === 'partner'
                    ? 'text-[#E8D6AB]'
                    : 'text-[#F6F1E8]/70 hover:text-[#E8D6AB]'
                }`}
              >
                {activeTab === 'partner' && (
                  <motion.span
                    layoutId="contact-tab-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-[#092B24] border border-[#C8A45D]/60 shadow-md"
                  />
                )}
                <ChefHat className="relative z-10 w-4 h-4" />
                <span className="relative z-10">Partner Registration</span>
              </button>
            </div>

            {/* Status Feedback Banner */}
            {status.state === 'success' && (
              <div
                role="status"
                className="mb-6 rounded-2xl border border-[#C8A45D]/60 bg-[#092B24]/80 p-5 flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#E8D6AB] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#E8D6AB]">
                    Enquiry Submitted {status.refId ? `• Ref ${status.refId}` : ''}
                  </p>
                  <p className="text-xs sm:text-sm text-[#F6F1E8]/85 mt-1">
                    {status.message}
                  </p>
                </div>
              </div>
            )}

            {status.state === 'error' && (
              <div
                role="alert"
                className="mb-6 rounded-2xl border border-[#E87525]/65 bg-[#E87525]/12 p-5 flex items-start gap-3.5"
              >
                <AlertCircle className="w-5 h-5 text-[#E87525] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#E8D6AB]">
                    Submission Attention Needed
                  </p>
                  <p className="text-xs sm:text-sm text-[#F6F1E8]/85 mt-1">
                    {status.message}
                  </p>
                </div>
              </div>
            )}

            <AnimatePresence mode="wait">
              {activeTab === 'organization' ? (
                <motion.form
                  key="org-form"
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? {} : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="org-name" className={labelBase}>
                        Name *
                      </label>
                      <input
                        id="org-name"
                        type="text"
                        required
                        value={orgForm.name}
                        onChange={(e) => setOrgForm({ ...orgForm, name: e.target.value })}
                        placeholder="Your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'err-org-name' : undefined}
                        className={inputBase}
                      />
                      <FieldError id="err-org-name" message={errors.name} />
                    </div>

                    <div>
                      <label htmlFor="org-company" className={labelBase}>
                        Company / Organization *
                      </label>
                      <input
                        id="org-company"
                        type="text"
                        required
                        value={orgForm.organization}
                        onChange={(e) =>
                          setOrgForm({ ...orgForm, organization: e.target.value })
                        }
                        placeholder="Organization name"
                        aria-invalid={Boolean(errors.organization)}
                        aria-describedby={errors.organization ? 'err-org-company' : undefined}
                        className={inputBase}
                      />
                      <FieldError id="err-org-company" message={errors.organization} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="org-email" className={labelBase}>
                        Email *
                      </label>
                      <input
                        id="org-email"
                        type="email"
                        required
                        value={orgForm.email}
                        onChange={(e) => setOrgForm({ ...orgForm, email: e.target.value })}
                        placeholder="name@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-org-email' : undefined}
                        className={inputBase}
                      />
                      <FieldError id="err-org-email" message={errors.email} />
                    </div>

                    <div>
                      <label htmlFor="org-phone" className={labelBase}>
                        Phone *
                      </label>
                      <input
                        id="org-phone"
                        type="tel"
                        required
                        value={orgForm.phone}
                        onChange={(e) => setOrgForm({ ...orgForm, phone: e.target.value })}
                        placeholder="+91 98XXX XXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'err-org-phone' : undefined}
                        className={inputBase}
                      />
                      <FieldError id="err-org-phone" message={errors.phone} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label htmlFor="org-location" className={labelBase}>
                        Location *
                      </label>
                      <input
                        id="org-location"
                        type="text"
                        required
                        value={orgForm.location}
                        onChange={(e) =>
                          setOrgForm({ ...orgForm, location: e.target.value })
                        }
                        placeholder="City / Campus"
                        aria-invalid={Boolean(errors.location)}
                        aria-describedby={errors.location ? 'err-org-location' : undefined}
                        className={inputBase}
                      />
                      <FieldError id="err-org-location" message={errors.location} />
                    </div>

                    <CustomSelect
                      id="org-service"
                      label="Service Required *"
                      value={orgForm.service}
                      onChange={(val) => setOrgForm({ ...orgForm, service: val })}
                      options={ORGANIZATION_SERVICES}
                      error={errors.service}
                    />

                    <div>
                      <label htmlFor="org-headcount" className={labelBase}>
                        Approx. Headcount *
                      </label>
                      <input
                        id="org-headcount"
                        type="text"
                        required
                        value={orgForm.headcount}
                        onChange={(e) =>
                          setOrgForm({ ...orgForm, headcount: e.target.value })
                        }
                        placeholder="e.g. 150 pax"
                        aria-invalid={Boolean(errors.headcount)}
                        aria-describedby={errors.headcount ? 'err-org-headcount' : undefined}
                        className={inputBase}
                      />
                      <FieldError id="err-org-headcount" message={errors.headcount} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="org-description" className={labelBase}>
                      Requirement Description *
                    </label>
                    <textarea
                      id="org-description"
                      rows={4}
                      required
                      value={orgForm.description}
                      onChange={(e) =>
                        setOrgForm({ ...orgForm, description: e.target.value })
                      }
                      placeholder="Share meal cadence, cuisine preferences, dietary requirements, or event dates..."
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={errors.description ? 'err-org-desc' : undefined}
                      className={inputBase}
                    />
                    <FieldError id="err-org-desc" message={errors.description} />
                  </div>

                  <div className="pt-2">
                    <PrimaryButton
                      type="submit"
                      variant="gold"
                      disabled={status.state === 'submitting'}
                      className="w-full sm:w-auto"
                    >
                      {status.state === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Submitting Request...
                        </>
                      ) : (
                        'Submit Organization Enquiry'
                      )}
                    </PrimaryButton>
                  </div>
                </motion.form>
              ) : (
                <motion.form
                  key="partner-form"
                  initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? {} : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="partner-person" className={labelBase}>
                        Contact Person *
                      </label>
                      <input
                        id="partner-person"
                        type="text"
                        required
                        value={partnerForm.contactPerson}
                        onChange={(e) =>
                          setPartnerForm({ ...partnerForm, contactPerson: e.target.value })
                        }
                        placeholder="Full name"
                        aria-invalid={Boolean(errors.contactPerson)}
                        aria-describedby={errors.contactPerson ? 'err-p-person' : undefined}
                        className={inputBase}
                      />
                      <FieldError id="err-p-person" message={errors.contactPerson} />
                    </div>

                    <div>
                      <label htmlFor="partner-biz" className={labelBase}>
                        Business Name *
                      </label>
                      <input
                        id="partner-biz"
                        type="text"
                        required
                        value={partnerForm.businessName}
                        onChange={(e) =>
                          setPartnerForm({ ...partnerForm, businessName: e.target.value })
                        }
                        placeholder="Kitchen / Caterer / Brand name"
                        aria-invalid={Boolean(errors.businessName)}
                        aria-describedby={errors.businessName ? 'err-p-biz' : undefined}
                        className={inputBase}
                      />
                      <FieldError id="err-p-biz" message={errors.businessName} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <CustomSelect
                      id="partner-category"
                      label="Business Category *"
                      value={partnerForm.category}
                      onChange={(val) => setPartnerForm({ ...partnerForm, category: val })}
                      options={PARTNER_CATEGORIES}
                      error={errors.category}
                    />

                    <div>
                      <label htmlFor="partner-email" className={labelBase}>
                        Email *
                      </label>
                      <input
                        id="partner-email"
                        type="email"
                        required
                        value={partnerForm.email}
                        onChange={(e) =>
                          setPartnerForm({ ...partnerForm, email: e.target.value })
                        }
                        placeholder="contact@kitchen.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-p-email' : undefined}
                        className={inputBase}
                      />
                      <FieldError id="err-p-email" message={errors.email} />
                    </div>

                    <div>
                      <label htmlFor="partner-phone" className={labelBase}>
                        Phone *
                      </label>
                      <input
                        id="partner-phone"
                        type="tel"
                        required
                        value={partnerForm.phone}
                        onChange={(e) =>
                          setPartnerForm({ ...partnerForm, phone: e.target.value })
                        }
                        placeholder="+91 98XXX XXXXX"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'err-p-phone' : undefined}
                        className={inputBase}
                      />
                      <FieldError id="err-p-phone" message={errors.phone} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="partner-location" className={labelBase}>
                        Location *
                      </label>
                      <input
                        id="partner-location"
                        type="text"
                        required
                        value={partnerForm.location}
                        onChange={(e) =>
                          setPartnerForm({ ...partnerForm, location: e.target.value })
                        }
                        placeholder="Kitchen base city / locality"
                        aria-invalid={Boolean(errors.location)}
                        aria-describedby={errors.location ? 'err-p-location' : undefined}
                        className={inputBase}
                      />
                      <FieldError id="err-p-location" message={errors.location} />
                    </div>

                    <div>
                      <label htmlFor="partner-areas" className={labelBase}>
                        Service Areas *
                      </label>
                      <input
                        id="partner-areas"
                        type="text"
                        required
                        value={partnerForm.serviceAreas}
                        onChange={(e) =>
                          setPartnerForm({ ...partnerForm, serviceAreas: e.target.value })
                        }
                        placeholder="Zones / Tech corridors covered"
                        aria-invalid={Boolean(errors.serviceAreas)}
                        aria-describedby={errors.serviceAreas ? 'err-p-areas' : undefined}
                        className={inputBase}
                      />
                      <FieldError id="err-p-areas" message={errors.serviceAreas} />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="partner-desc" className={labelBase}>
                      Business Description *
                    </label>
                    <textarea
                      id="partner-desc"
                      rows={4}
                      required
                      value={partnerForm.description}
                      onChange={(e) =>
                        setPartnerForm({ ...partnerForm, description: e.target.value })
                      }
                      placeholder="Describe your signature cuisines, daily production capacity, FSSAI compliance, and packaging readiness..."
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={errors.description ? 'err-p-desc' : undefined}
                      className={inputBase}
                    />
                    <FieldError id="err-p-desc" message={errors.description} />
                  </div>

                  <div className="pt-2">
                    <PrimaryButton
                      type="submit"
                      variant="emerald"
                      disabled={status.state === 'submitting'}
                      className="w-full sm:w-auto"
                    >
                      {status.state === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Submitting Registration...
                        </>
                      ) : (
                        'Submit Partner Registration'
                      )}
                    </PrimaryButton>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
