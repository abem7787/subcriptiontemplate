import React, { useState } from "react";
import {
  Button,
  Card,
  CardBody,
  Col,
  Container,
  FormGroup,
  Input,
  Row,
} from "reactstrap";
import { campaignLabel, readCampaign } from "utils/campaign";
import { sendInquiry, trackLead } from "utils/sendInquiry";
import { PROMPT_WORK } from "data/site";
import grokRobot from "assets/img/grok-robot.jpg";

const AUDIENCES = [
  "Solo founder at home",
  "One-person company",
  "Large company",
];
const GOALS = [
  "Marketing prompts",
  "Business logistics prompts",
  "Marketing and logistics",
];

function planMessage(fields, plan, campaign) {
  const lines = [
    `Audience: ${fields.audience}`,
    `Goal: ${fields.goal}`,
    `Campaign: ${campaignLabel(campaign)}`,
    "",
    fields.details,
  ];
  if (plan) {
    lines.push(
      "",
      "Grok plan",
      plan.headline,
      plan.summary,
      "",
      "Automation",
      ...plan.automation.map((item) => `- ${item}`),
      "",
      "Ad headlines",
      ...plan.adHeadlines.map((item) => `- ${item}`),
      "",
      `Ad description: ${plan.adDescription}`,
      "",
      plan.nextStep
    );
  } else {
    lines.push("", "Grok draft was not available for this request.");
  }
  return lines.join("\n");
}

export default function GrokMarketingAgent() {
  const [fields, setFields] = useState({
    name: "",
    email: "",
    audience: AUDIENCES[0],
    goal: GOALS[2],
    details: "",
    companyWebsite: "",
  });
  const [plan, setPlan] = useState(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  function update(event) {
    const { name, value } = event.target;
    setFields((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (fields.companyWebsite) {
      setFields({
        name: "",
        email: "",
        audience: AUDIENCES[0],
        goal: GOALS[2],
        details: "",
        companyWebsite: "",
      });
      return;
    }
    if (!fields.name.trim() || !fields.email.trim() || fields.details.trim().length < 12) {
      setStatus("Add your name, email, and a short description of the work.");
      return;
    }

    setBusy(true);
    setStatus("");
    setPlan(null);
    const campaign = readCampaign();
    let nextPlan = null;
    let draftNote = "";

    try {
      const response = await fetch("/api/marketing-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.plan) {
        nextPlan = data.plan;
        setPlan(data.plan);
      } else if (data && data.error) {
        draftNote = data.error;
      } else {
        draftNote = "The Grok draft did not finish. Your note can still be sent.";
      }
    } catch (error) {
      draftNote = "The Grok draft did not finish. Your note can still be sent.";
    }

    try {
      await sendInquiry({
        name: fields.name.trim(),
        email: fields.email.trim(),
        message: planMessage(fields, nextPlan, campaign),
      });
      trackLead(fields.audience);
      setStatus(
        nextPlan
          ? "Your plan is below, and a copy was sent to Right Angle Tech."
          : `${draftNote} Your inquiry was still sent.`
      );
    } catch (error) {
      setStatus(
        nextPlan
          ? "The plan is below. The email did not send. Call or use WhatsApp and we can pick it up from here."
          : draftNote || "The inquiry did not send. Call or use WhatsApp."
      );
    }
    setBusy(false);
  }

  return (
    <section id="grok-agent" className="section section-lg" style={{ scrollMarginTop: "11rem" }}>
      <Container>
        <Row className="align-items-start">
          <Col lg="5" className="mb-5 mb-lg-0">
            <h2 className="display-3">Grok prompts for the work you still do by hand</h2>
            <p className="lead text-muted">
              Right Angle Tech LLC sets up Grok prompts so a solo founder or a
              larger team can manage marketing and business logistics with
              fewer people in the loop. A person still approves what goes out.
            </p>
            {PROMPT_WORK.map((group) => (
              <div key={group.title} className="mt-4">
                <h3 className="h4 mb-2">{group.title}</h3>
                <ul className="text-muted pl-3 mb-0">
                  {group.items.map((item) => (
                    <li key={item} className="mb-2">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="text-muted mt-4 mb-0">
              Google Ads can point at this page. When a plan or a message is
              sent, the site records a generate_lead event in Google Analytics.
              Mark that event as a conversion, then import it into Google Ads.
              Campaign tags such as gclid and utm are saved with the inquiry.
            </p>
          </Col>
          <Col lg="7">
            <Card className="shadow border-0">
              <CardBody className="p-lg-5">
                <Row className="align-items-center mb-4">
                  <Col xs="5" sm="4" className="text-center mb-3 mb-sm-0">
                    <img
                      alt="Robot illustration beside the Grok plan description"
                      className="img-fluid"
                      src={grokRobot}
                      style={{ maxWidth: "220px", width: "100%" }}
                    />
                  </Col>
                  <Col xs="7" sm="8">
                    <h3 className="h4 mb-1">Get a Grok plan</h3>
                    <p className="text-muted mb-0">
                      Tell us who you are and what you want to run with fewer
                      people in the loop. The draft stays practical, and the same
                      note comes to us as an inquiry.
                    </p>
                  </Col>
                </Row>
                <form onSubmit={handleSubmit}>
                  <FormGroup>
                    <Input name="name" placeholder="Your name" value={fields.name} onChange={update} />
                  </FormGroup>
                  <FormGroup>
                    <Input name="email" type="email" placeholder="Email address" value={fields.email} onChange={update} />
                  </FormGroup>
                  <FormGroup>
                    <Input type="select" name="audience" value={fields.audience} onChange={update}>
                      {AUDIENCES.map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </Input>
                  </FormGroup>
                  <FormGroup>
                    <Input type="select" name="goal" value={fields.goal} onChange={update}>
                      {GOALS.map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </Input>
                  </FormGroup>
                  <FormGroup>
                    <Input
                      type="textarea"
                      name="details"
                      rows="4"
                      placeholder="What do you sell, and which marketing or logistics work should take less time?"
                      value={fields.details}
                      onChange={update}
                    />
                  </FormGroup>
                  <div style={{ position: "absolute", left: "-10000px", height: 0, overflow: "hidden" }} aria-hidden="true">
                    <label htmlFor="agent-company-website">Company website</label>
                    <input
                      id="agent-company-website"
                      name="companyWebsite"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={fields.companyWebsite}
                      onChange={update}
                    />
                  </div>
                  <Button color="primary" type="submit" disabled={busy}>
                    {busy ? "Writing the plan..." : "Build my plan"}
                  </Button>
                </form>
                {status ? <p className="mt-4 mb-0">{status}</p> : null}
                {plan ? (
                  <div className="mt-4">
                    <h4 className="h5">{plan.headline}</h4>
                    <p className="text-muted">{plan.summary}</p>
                    <h5 className="h6">Automation</h5>
                    <ul>
                      {plan.automation.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <h5 className="h6">Ad lines for Google Ads</h5>
                    <ul>
                      {plan.adHeadlines.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                    <p className="mb-1">{plan.adDescription}</p>
                    <p className="text-muted small">
                      Headlines work best at 30 characters or fewer, and the
                      description at 90. Edit them before you paste them into a
                      campaign.
                    </p>
                    <p className="mb-0">{plan.nextStep}</p>
                  </div>
                ) : null}
              </CardBody>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
