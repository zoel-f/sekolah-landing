"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { TentangSection } from "@/components/tentang-section";
import { KegiatanSection } from "@/components/kegiatan-section";
import { FasilitasSection } from "@/components/fasilitas-section";
import { KurikulumSection } from "@/components/kurikulum-section";
import { GuruSection } from "@/components/guru-section";
import { TestimoniSection } from "@/components/testimoni-section";
import { FAQSection } from "@/components/faq-section";
import { CTASection } from "@/components/cta-section";
import { Footer } from "@/components/footer";
import { RegistrationModal } from "@/components/registration-modal";

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <>
      <Navbar onDaftarClick={openModal} />
      <main id="main">
        <Hero onDaftarClick={openModal} />
        <TentangSection />
        <KegiatanSection />
        <FasilitasSection />
        <KurikulumSection />
        <GuruSection />
        <TestimoniSection />
        <FAQSection />
        <CTASection onDaftarClick={openModal} />
      </main>
      <Footer />
      <RegistrationModal open={modalOpen} onClose={closeModal} />
    </>
  );
}
