/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { RouterProvider, useRouter } from './context/RouterContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PageShell, ScrollProgressBar } from './components/MotionPrimitives';
import { LightningCursor } from './components/LightningCursor';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import {
  AboutUsPage,
  FirmOverviewPage,
  RegistrationsPage,
  VisionValuesPage,
  CoreValuesPage,
  FounderCeoPage,
  TeamAssociatesPage,
  AssociateDetailPage,
} from './pages/FirmPages';
import { AllServicesPage, IndividualServicePage } from './pages/ServicesPages';
import {
  AllProjectsPage,
  InfrastructureProjectsPage,
  BuildingsProjectsPage,
  SectorProjectPage,
  AuditsReviewsPage,
} from './pages/ProjectsPages';
import {
  SectorsPage,
  MethodologyPage,
  ClientApproachPage,
  ContactPage,
} from './pages/SectorsAndContactPages';

function RouteView() {
  const { currentPath } = useRouter();

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage />;
      case '/about-us':
        return <AboutUsPage />;
      case '/firm-overview':
        return <FirmOverviewPage />;
      case '/registrations':
        return <RegistrationsPage />;
      case '/vision-values':
        return <VisionValuesPage />;
      case '/core-values':
        return <CoreValuesPage />;
      case '/leadership/founder-ceo':
        return <FounderCeoPage />;
      case '/team-associates':
        return <TeamAssociatesPage />;
      case '/associates/naeem-khan':
        return <AssociateDetailPage associateId="naeem-khan" />;
      case '/associates/ali-ahmed-siddiqui':
        return <AssociateDetailPage associateId="ali-ahmed-siddiqui" />;
      case '/associates/ubaid-yousuf':
        return <AssociateDetailPage associateId="ubaid-yousuf" />;
      case '/services':
        return <AllServicesPage />;
      case '/services/consultancy':
      case '/services/electrical':
      case '/services/hvac':
      case '/services/plumbing':
      case '/services/fire-protection':
      case '/services/mechanical':
      case '/services/structure':
      case '/services/alternate-energy':
      case '/services/procurement':
      case '/services/vertical-transportation':
      case '/services/construction-management':
      case '/services/bim-modeling':
        return <IndividualServicePage slug={currentPath.replace('/services/', '')} />;
      case '/projects':
        return <AllProjectsPage />;
      case '/projects/infrastructure':
        return <InfrastructureProjectsPage />;
      case '/projects/buildings':
        return <BuildingsProjectsPage />;
      case '/projects/industrial':
      case '/projects/education':
      case '/projects/healthcare':
      case '/projects/residential':
        return <SectorProjectPage route={currentPath} />;
      case '/projects/audits-reviews':
        return <AuditsReviewsPage />;
      case '/sectors':
        return <SectorsPage />;
      case '/methodology':
        return <MethodologyPage />;
      case '/client-approach':
        return <ClientApproachPage />;
      case '/contact':
        return <ContactPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <PageShell routeKey={currentPath}>{renderPage()}</PageShell>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <div className="min-h-screen flex flex-col bg-[#F8FAF9] text-[#0F1E16]">
          <ScrollProgressBar />
          <LightningCursor />
          <Navbar />
          <div className="flex-1">
            <RouteView />
          </div>
          <Footer />
          <WhatsAppButton />
        </div>
      </RouterProvider>
    </MotionConfig>
  );
}
