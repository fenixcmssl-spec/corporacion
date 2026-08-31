"use client";

import { SaasLandingPage } from '@/components/saas-frontend/SaasLandingPage';

export default function Home() {
  return (
    <SaasLandingPage 
      themes={[]} 
      onLicensePurchased={(plan) => console.log("Licencia seleccionada:", plan)}
      onGoToSuperAdmin={() => window.location.href = "/admin"}
      onGoToDemoStore={() => window.location.href = "/"}
    />
  );
}
