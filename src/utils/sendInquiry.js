import emailjs from "@emailjs/browser";

const SERVICE_ID = "service_oye8ims";
const TEMPLATE_ID = "template_qkp6rlv";
const PUBLIC_KEY = "XuGin8W23JakIwEdw";

export async function sendInquiry({ name, email, message }) {
  const result = await emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    {
      from_name: name,
      from_email: email,
      message,
      to_email: "rightangletechbusinesssolution@gmail.com",
    },
    PUBLIC_KEY
  );
  if (result.status !== 200) {
    throw new Error("Email was not accepted.");
  }
  return result;
}

export function trackLead(label) {
  if (typeof window.gtag !== "function") return;
  const campaign = window.sessionStorage.getItem("rat-campaign") || "";
  window.gtag("event", "generate_lead", {
    event_category: "contact",
    event_label: label || "unspecified",
    campaign,
  });
}
