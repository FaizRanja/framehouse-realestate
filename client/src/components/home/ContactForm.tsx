import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Send, CheckCircle2, ShieldCheck, ArrowLeft, Sparkles, Building, Mail, Phone, User, MapPin } from 'lucide-react';
import { fetchApi } from '../../lib/api';
import { useToast } from '../../context/ToastContext';

export const ContactForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();

  const prefilledVideoType = searchParams.get('videoType') || searchParams.get('package') || searchParams.get('service') || 'Instagram & TikTok Reel Package';

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    propertyAddress: '',
    propertyType: 'Modern Villa / Single Family',
    listingPrice: '',
    photoCount: '25-35 Photos',
    desiredVideoType: prefilledVideoType,
    desiredDeliveryDate: 'Within 48 Hours',
    message: '',
    hasMediaRight: true,
  });

  useEffect(() => {
    if (prefilledVideoType) {
      setFormData((prev) => ({ ...prev, desiredVideoType: prefilledVideoType }));
    }
  }, [prefilledVideoType]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedLeadId, setSubmittedLeadId] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.hasMediaRight) {
      showToast('Media Rights Required', 'error', 'Please confirm authorization of property media.');
      return;
    }

    setIsSubmitting(true);

    const res = await fetchApi('/leads', {
      method: 'POST',
      body: JSON.stringify(formData),
    });

    setIsSubmitting(false);

    if (res.success && res.leadId) {
      setSubmittedLeadId(res.leadId);
      showToast('Video Request Submitted!', 'success', 'Our production team will review your property assets shortly.');
    } else {
      showToast('Submission Error', 'error', res.message || 'Error submitting lead.');
    }
  };

  if (submittedLeadId) {
    return (
      <div className="max-w-2xl mx-auto my-12 bg-pearl-100 dark:bg-obsidian-900 border border-gold-500/50 rounded-3xl p-8 sm:p-12 text-center shadow-glow-gold space-y-6">
        <div className="w-16 h-16 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10 stroke-[2]" />
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase font-extrabold tracking-widest text-gold-500">
            Request Reference #{submittedLeadId.slice(0, 8)}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-zinc-900 dark:text-white">
            Your Property Request Is Received.
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-300 max-w-lg mx-auto">
            Our production team will review your property information and reach out within 2 to 4 business hours to finalize video asset delivery.
          </p>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/work"
            className="w-full sm:w-auto px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider text-obsidian-950 bg-gold-500 hover:bg-gold-400 shadow-glow-gold transition-all"
          >
            Back to Video Portfolio
          </Link>
          <button
            onClick={() => setSubmittedLeadId(null)}
            className="w-full sm:w-auto px-6 py-3.5 rounded-full text-xs font-semibold text-zinc-400 hover:text-white"
          >
            Submit Another Listing
          </button>
        </div>
      </div>
    );
  }

  return (
    <section id="contact" className="py-24 bg-pearl-50 dark:bg-obsidian-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-600 dark:text-gold-400 flex items-center gap-1.5 mb-3">
                <Sparkles className="w-4 h-4" />
                Start Your Property Video
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold text-zinc-900 dark:text-white leading-tight">
                Have a Listing Worth Showing Off?
              </h2>
            </div>

            <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans">
              Provide your property details and media preferences below. We produce tailored video reels for Instagram, TikTok, YouTube, and real estate portals.
            </p>

            <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-800 text-xs text-zinc-600 dark:text-zinc-300">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold-500" />
                <span>hello@framehousevisuals.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold-500" />
                <span>+1 (800) 555-FRAME</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-gold-500" />
                <span>Los Angeles • Miami • New York</span>
              </div>
            </div>

            <div className="bg-pearl-100 dark:bg-obsidian-900 p-6 rounded-2xl border border-zinc-200 dark:border-gold-500/20 space-y-2 text-xs">
              <div className="font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-gold-500" />
                Media Authorization Security
              </div>
              <p className="text-zinc-500 dark:text-zinc-400">
                You retain full copyright of your photography assets. FRAMEHOUSE processes media solely for your authorized real estate marketing campaign.
              </p>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-pearl-100 dark:bg-obsidian-900 p-8 sm:p-10 rounded-3xl border border-zinc-200 dark:border-gold-500/20 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g. Sarah Montgomery"
                    className="w-full px-4 py-3 rounded-xl bg-pearl-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="sarah@luxuryrealty.com"
                    className="w-full px-4 py-3 rounded-xl bg-pearl-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-gold-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(310) 555-0192"
                    className="w-full px-4 py-3 rounded-xl bg-pearl-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2">
                    Company / Brokerage
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="e.g. Compass Beverly Hills"
                    className="w-full px-4 py-3 rounded-xl bg-pearl-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-gold-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2">
                  Property Address *
                </label>
                <input
                  type="text"
                  name="propertyAddress"
                  required
                  value={formData.propertyAddress}
                  onChange={handleChange}
                  placeholder="1420 Laurel Way, Beverly Hills, CA 90210"
                  className="w-full px-4 py-3 rounded-xl bg-pearl-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2">
                    Desired Video Format / Platforms *
                  </label>
                  <select
                    name="desiredVideoType"
                    value={formData.desiredVideoType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-pearl-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-gold-500"
                  >
                    <option value="Instagram Reel (9:16 Vertical)">Instagram Real Estate Reel (9:16)</option>
                    <option value="TikTok Property Video (9:16)">TikTok Property Video (9:16)</option>
                    <option value="YouTube Widescreen (16:9) Tour">YouTube Widescreen Tour (16:9)</option>
                    <option value="Full Multi-Platform Property Bundle">Full Multi-Platform Suite (IG + TikTok + YouTube + MLS)</option>
                    <option value="Zillow & MLS Portal Video">Zillow & MLS Compliant Video</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2">
                    Turnaround Preference
                  </label>
                  <select
                    name="desiredDeliveryDate"
                    value={formData.desiredDeliveryDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-pearl-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-gold-500"
                  >
                    <option value="Within 48 Hours">Standard 48 Hours</option>
                    <option value="Within 24 Hours">Priority Rush 24 Hours</option>
                    <option value="Within 3-5 Days">Flexible 3-5 Days</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300 mb-2">
                  Special Property Notes or Key Features
                </label>
                <textarea
                  name="message"
                  rows={3}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Mention key features to highlight (e.g. infinity pool, master suite view, wine cellar, dusk shot preference)..."
                  className="w-full px-4 py-3 rounded-xl bg-pearl-50 dark:bg-obsidian-950 border border-zinc-300 dark:border-zinc-800 text-sm text-zinc-900 dark:text-white focus:outline-none focus:border-gold-500"
                />
              </div>

              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="hasMediaRight"
                    checked={formData.hasMediaRight}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 rounded text-gold-500 focus:ring-gold-500 border-zinc-400 dark:border-zinc-700 bg-pearl-50 dark:bg-obsidian-950"
                  />
                  <span className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    I confirm that I have the right or photographer authorization to provide the submitted property photography for video marketing production.
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-full text-xs font-bold uppercase tracking-widest text-obsidian-950 bg-gradient-to-r from-gold-300 via-gold-500 to-amber-400 hover:brightness-110 shadow-glow-gold transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Processing Request...</span>
                ) : (
                  <>
                    <span>Request My Property Video</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
