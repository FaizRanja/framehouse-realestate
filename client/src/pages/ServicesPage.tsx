import React, { useEffect, useState } from 'react';
import { ServicesSection } from '../components/home/ServicesSection';
import { CTASection } from '../components/home/CTASection';
import { fetchApi } from '../lib/api';
import { Service } from '../types';

export const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    fetchApi('/services').then((res) => {
      if (res.success && res.services) setServices(res.services);
    });
  }, []);

  return (
    <div className="pt-32">
      <ServicesSection services={services} />
      <CTASection />
    </div>
  );
};
