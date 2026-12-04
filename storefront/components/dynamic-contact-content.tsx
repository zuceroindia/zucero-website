"use client";

import { useCMS } from "@/components/cms-provider";
import { ContentPage } from "@/components/content-page";
import { ContactForm } from "@/components/contact-form";

export function DynamicContactContent() {
  const { config } = useCMS();
  const contact = config.contact;

  return (
    <ContentPage
      eyebrow={contact.eyebrow}
      title={contact.title}
      intro={contact.intro}
      layout={config.sectionLayouts?.["contact.page"]}
    >
      <div className="contact-grid">
        <aside className="contact-details">
          {contact.supportEmail && <>
            <p className="eyebrow">Email</p>
            <p><a href={`mailto:${contact.supportEmail}`}>{contact.supportEmail}</a></p>
          </>}
          {contact.whatsappPhone && (
            <>
              <h3>WhatsApp</h3>
              <p>
                <a href={`https://wa.me/${contact.whatsappPhone.replace(/\D/g, "")}`} target="_blank" rel="noreferrer">
                  {contact.whatsappPhone}
                </a>
              </p>
            </>
          )}
          <h3>Order support</h3>
          <p>Please include your order number and the email or mobile number used at checkout.</p>
          {(contact.responseNote || contact.supportHours) && <>
            <h3>Response times</h3>
            {contact.supportHours && <p>{contact.supportHours}</p>}
            {contact.responseNote && <p>{contact.responseNote}</p>}
          </>}
          {contact.officeAddress && (
            <>
              <h3>Registered office</h3>
              <p>{contact.officeAddress}</p>
            </>
          )}
        </aside>
        <ContactForm />
      </div>
    </ContentPage>
  );
}
