import React, { useLayoutEffect, useState } from "react";
import { Hero } from "../components/Header";
import CampaignResults from "../components/CampaignResults";
import LiveReplies from "../components/LiveReplies";
import Problem from "../components/Problem";
import System from "../components/System";
import Process from "../components/Process";
import ROICalculator from "../components/ROICalculator";
import Offer from "../components/Offer";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import { SENDING_DAYS } from "../lib/infra";

// The former main page (English cold email offer), kept at /cold-email so
// its sections can move onto the main page later. It isn't linked from the
// main site. Unused sections still in components/: Comparison, Timeline,
// Advantage, Protocol, Features
const ColdEmail = () => {
  // Monthly sending volume and fee per attended call, set in the ROI
  // calculator and also shown in the offer
  const [messagesSent, setMessagesSent] = useState(10000 * SENDING_DAYS);
  const [feePerCall, setFeePerCall] = useState(250);

  useLayoutEffect(() => {
    const prev = document.title;
    document.title = "Scalar | Cold email outreach";
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <>
      <Hero />
      <CampaignResults />
      <Problem />
      <System />
      <Process />
      <ROICalculator
        messagesSent={messagesSent}
        setMessagesSent={setMessagesSent}
        feePerCall={feePerCall}
        setFeePerCall={setFeePerCall}
      />
      <Offer messagesSent={messagesSent} feePerCall={feePerCall} />
      <LiveReplies />
      <Testimonials />
      <FAQ />
    </>
  );
};

export default ColdEmail;
