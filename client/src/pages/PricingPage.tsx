import React, { useEffect, useState } from 'react';
import { PricingSection } from '../components/home/PricingSection';
import { FAQAccordion } from '../components/home/FAQAccordion';
import { CTASection } from '../components/home/CTASection';
import { fetchApi } from '../lib/api';
import { PricingPlan } from '../types';

export const PricingPage: React.FC = () => {
  const [plans, setPlans] = useState<PricingPlan[]>([]);

  useEffect(() => {
    fetchApi('/pricing').then((res) => {
      if (res.success && (res.plans || res.pricing)) setPlans(res.plans || res.pricing);
    });
  }, []);

  return (
    <div className="pt-32">
      <PricingSection plans={plans} />
      <FAQAccordion />
      <CTASection />
    </div>
  );
};
