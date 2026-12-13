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
  WhoWeAreOverviewPage,
  CeosVisionPage,
  HistoryPage,
  WhyUsPage,
  CorporateResponsibilityPage,
} from './pages/WhoWeArePages';
import { SectorsHubPage, SectorDetailPage } from './pages/SectorsPages';
import { AllServicesPage, ClientServiceDetailPage } from './pages/ServicesPages';
import {
  AllProjectsPage,
  InfrastructureProjectsPage,
  BuildingsProjectsPage,
  IndividualProjectPage,
} from './pages/ProjectsPages';
import {
  LeadershipOverviewPage,
  OurTeamPage,
  AwardsAccreditationPage,
  AssociateDetailPage,
} from './pages/LeadershipPages';
import { WhyJoinUsPage, JobOpportunitiesPage } from './pages/CareerPages';
import { ContactPage } from './pages/ContactPage';

function RouteView() {
  const { currentPath } = useRouter();

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage />;

      // Who We Are
      case '/who-we-are':
        return <WhoWeAreOverviewPage />;
      case '/who-we-are/ceos-vision':
        return <CeosVisionPage />;
      case '/who-we-are/history':
        return <HistoryPage />;
      case '/who-we-are/why-us':
        return <WhyUsPage />;
      case '/who-we-are/corporate-responsibility':
        return <CorporateResponsibilityPage />;

      // Sectors (Infrastructure & Building)
      case '/sectors':
        return <SectorsHubPage />;
      case '/sectors/urban-development':
      case '/sectors/public-health':
      case '/sectors/communal':
      case '/sectors/amusement-parks':
      case '/sectors/offices':
      case '/sectors/retails-commercials':
      case '/sectors/mixed-use-developments':
      case '/sectors/education':
      case '/sectors/residential':
      case '/sectors/hospital-healthcare':
      case '/sectors/high-rises':
        return <SectorDetailPage route={currentPath} />;

      // Services
      case '/services':
        return <AllServicesPage />;
      case '/services/urban-planning':
      case '/services/transportation':
      case '/services/architectural':
      case '/services/structure':
      case '/services/mep':
      case '/services/project-management':
      case '/services/contracts':
        return <ClientServiceDetailPage route={currentPath} />;

      // Projects
      case '/projects':
        return <AllProjectsPage />;
      case '/projects/infrastructure':
        return <InfrastructureProjectsPage />;
      case '/projects/buildings':
        return <BuildingsProjectsPage />;

      // Leadership & Associates
      case '/leadership':
        return <LeadershipOverviewPage />;
      case '/leadership/our-team':
        return <OurTeamPage />;
      case '/leadership/awards-accreditation':
        return <AwardsAccreditationPage />;
      case '/associates/naeem-khan':
        return <AssociateDetailPage associateId="naeem-khan" />;
      case '/associates/ali-ahmed-siddiqui':
        return <AssociateDetailPage associateId="ali-ahmed-siddiqui" />;
      case '/associates/ubaid-yousuf':
        return <AssociateDetailPage associateId="ubaid-yousuf" />;

      // Career
      case '/career/why-join-us':
        return <WhyJoinUsPage />;
      case '/career/job-opportunities':
        return <JobOpportunitiesPage />;

      // Contact
      case '/contact':
        return <ContactPage />;

      default:
        if (currentPath === '/projects/audits-reviews') {
          return <AllProjectsPage />;
        }
        if (currentPath.startsWith('/projects/')) {
          const projectId = currentPath.replace('/projects/', '').trim();
          if (projectId) {
            return <IndividualProjectPage projectId={projectId} />;
          }
        }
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
