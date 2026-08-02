import React, { useEffect, useState } from 'react';
import { Hero } from '../components/home/Hero';
import { SampleVideosMarquee } from '../components/home/SampleVideosMarquee';
import { PortfolioGrid } from '../components/home/PortfolioGrid';
import { ServicesSection } from '../components/home/ServicesSection';
import { PricingSection } from '../components/home/PricingSection';
import { BeforeAfterSlider } from '../components/home/BeforeAfterSlider';
import { ProcessTimeline } from '../components/home/ProcessTimeline';
import { AnimatedCounter } from '../components/home/AnimatedCounter';
import { Testimonials } from '../components/home/Testimonials';
import { FAQAccordion } from '../components/home/FAQAccordion';
import { ContactForm } from '../components/home/ContactForm';
import { CTASection } from '../components/home/CTASection';
import { VideoModal } from '../components/common/VideoModal';
import { fetchApi } from '../lib/api';
import { Project, Service, PricingPlan, Testimonial, SiteSettings } from '../types';

export const HomePage: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [pricingPlans, setPricingPlans] = useState<PricingPlan[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [settings, setSettings] = useState<SiteSettings | undefined>();

  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const fallbackVideoUrl = 'http://localhost:5000/uploads/file-1785583641780-966495584.mp4';

  useEffect(() => {
    const loadData = async () => {
      const [projRes, servRes, priceRes, testRes, setRes] = await Promise.all([
        fetchApi('/projects?publishedOnly=true'),
        fetchApi('/services'),
        fetchApi('/pricing'),
        fetchApi('/testimonials'),
        fetchApi('/settings'),
      ]);

      if (projRes.success && projRes.projects) setProjects(projRes.projects);
      if (servRes.success && servRes.services) setServices(servRes.services);
      if (priceRes.success && (priceRes.plans || priceRes.pricing)) setPricingPlans(priceRes.plans || priceRes.pricing);
      if (testRes.success && testRes.testimonials) setTestimonials(testRes.testimonials);
      if (setRes.success && setRes.settings) setSettings(setRes.settings);
    };

    loadData();
  }, []);

  const openSampleVideoModal = (videoUrl: string, title: string) => {
    setSelectedProject({
      id: 'sample-modal',
      title,
      slug: 'sample-video',
      category: 'Luxury',
      propertyType: 'Estate Villa',
      description: 'High-definition 4K real estate property motion reel produced for Instagram Reels, TikTok, YouTube Shorts, and listing portals.',
      thumbnailUrl: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      videoUrl: videoUrl || fallbackVideoUrl,
      duration: '45 sec',
      location: 'Beverly Hills, CA',
      deliverables: JSON.stringify(['Instagram Reel 9:16', 'TikTok Property Reel', 'YouTube Widescreen Master', 'Agent Branding Overlay']),
      featured: true,
      published: true,
      order: 1,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <>
      <Hero
        onPlayDemo={() => {
          if (projects.length > 0 && projects[0].videoUrl) {
            setSelectedProject(projects[0]);
          } else {
            openSampleVideoModal(
              fallbackVideoUrl,
              'The Summit Estate — Beverly Hills'
            );
          }
        }}
      />

      <SampleVideosMarquee onSelectVideo={openSampleVideoModal} />

      <PortfolioGrid
        projects={projects}
        onSelectProject={(proj) => setSelectedProject(proj)}
      />

      <ServicesSection services={services} />

      <PricingSection plans={pricingPlans} />

      <BeforeAfterSlider />

      <ProcessTimeline />

      <AnimatedCounter settings={settings} />

      <Testimonials testimonials={testimonials} />

      <FAQAccordion />

      <ContactForm />

      <CTASection />

      {/* Fullscreen Video Modal Popup */}
      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
};
