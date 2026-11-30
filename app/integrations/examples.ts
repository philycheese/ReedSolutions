const workshopMedia = "/media/integrations/supplier-delivery-delays";

export const workshopExample = {
  title: "Supplier delays & stock availability",
  href: "/integrations/supplier-delivery-delays/",
  industry: "Manufacturing & distribution",
  software: ["Microsoft Outlook", "Dynamics 365 Business Central", "WhatsApp"],
  blurb: "A supplier moves a delivery date. The workshop portal checks which customer orders rely on those parts and shows Sales who needs a call.",
  film: {
    title: "One delivery slips. Who needs to know?",
    burnedInCaptions: true,
    label: "Workshop film",
    duration: "2 min 01 sec",
    src: `${workshopMedia}/workshop-film.mp4?edit=2`,
    poster: `${workshopMedia}/poster.png`,
    portrait: {
      src: `${workshopMedia}/workshop-film-portrait.mp4?edit=2`,
      poster: `${workshopMedia}/poster-portrait.png`,
    },
    captions: `${workshopMedia}/workshop-captions.vtt`,
  },
  screenshot: {
    src: `${workshopMedia}/order-register.png`,
    width: 832,
    height: 416,
    alt: "The order register shows three customer orders. Only Limmat Packaging is flagged for a call.",
  },
};

const propertyMedia = "/media/integrations/repair-approvals";

export const propertyExample = {
  title: "Property management platform",
  href: "/integrations/repair-approvals/",
  industry: "Property management",
  software: ["GARAIO REM", "Microsoft Outlook", "SharePoint"],
  blurb: "Quaihaus arranges repairs for building owners in Zürich. When a plumber quotes the same price at two addresses, Nora can give him the go-ahead at one and needs the owner’s permission at the other.",
  film: {
    title: "Can we tell the plumber to go ahead?",
    label: "Quaihaus film",
    duration: "1 min 57 sec",
    src: `${propertyMedia}/quaihaus-film.mp4?edit=2`,
    poster: `${propertyMedia}/poster.png`,
    portrait: {
      src: `${propertyMedia}/quaihaus-film-portrait.mp4?edit=2`,
      poster: `${propertyMedia}/poster-portrait.png`,
    },
    captions: `${propertyMedia}/quaihaus-captions.vtt?edit=2`,
  },
  screenshot: {
    src: `${propertyMedia}/repair-register.png`,
    width: 1000,
    height: 818,
    alt: "Quaihaus repair register in Zürich. Lindenweg needs owner approval. The same CHF 1,850 quote at Seestrasse is within the owner’s limit.",
  },
};

const frameMedia = "/media/integrations/frame-costing";

export const frameCostingExample = {
  title: "Design changes & job costing",
  href: "/integrations/frame-costing/",
  industry: "Metal fabrication & shopfitting",
  software: ["Onshape", "bexio"],
  blurb: "A shop wants its display frame a metre longer. The workshop portal reads the revised Onshape drawing and uses steel prices from bexio to work out what the change will cost.",
  film: {
    title: "What will the longer frame cost?",
    burnedInCaptions: true,
    allowMutedAutoplay: true,
    label: "Display frame film",
    duration: "2 min 25 sec",
    src: `${frameMedia}/frame-film.mp4?edit=3`,
    poster: `${frameMedia}/poster.png`,
    portrait: {
      src: `${frameMedia}/frame-film-portrait.mp4?edit=3`,
      poster: `${frameMedia}/poster-portrait.png`,
    },
    captions: `${frameMedia}/frame-captions.vtt?edit=2`,
  },
  screenshot: {
    src: `${frameMedia}/cutting-plan.png`,
    width: 1877,
    height: 918,
    alt: "The revised frame and its cutting plan. Three rails fit on a 12 m bar and the fourth on a 6 m bar, for CHF 144 in steel.",
  },
  customerPdf: `${frameMedia}/FC-218-B.pdf`,
};

const broadbandMedia = "/media/integrations/broadband-cancellations";

export const broadbandExample = {
  title: "Broadband cancellations & contract fees",
  href: "/integrations/broadband-cancellations/",
  industry: "Internet service providers",
  software: ["Customer portal", "Splynx", "Microsoft Outlook"],
  blurb: "Kelley’s portal takes her cancellation request, while her provider’s billing system holds her contract. Connecting the two replaces four emails with a £120 fee she can review on screen.",
  film: {
    title: "What will it cost to cancel?",
    label: "Broadband cancellation film",
    duration: "1 min 38 sec",
    burnedInCaptions: true,
    src: `${broadbandMedia}/broadband-film.mp4?v=3`,
    poster: `${broadbandMedia}/poster.png?v=2`,
    portrait: {
      src: `${broadbandMedia}/broadband-film-portrait.mp4?v=3`,
      poster: `${broadbandMedia}/poster-portrait.png?v=2`,
    },
    captions: `${broadbandMedia}/broadband-captions.vtt?v=3`,
  },
  screenshot: {
    src: `${broadbandMedia}/fee-review.png?v=2`,
    width: 929,
    height: 741,
    alt: "Kelley’s portal shows a £120 early termination fee for three months at £40. She can keep her broadband or accept the fee and cancel.",
  },
};

export const integrationExamples = [workshopExample, propertyExample, frameCostingExample, broadbandExample];
