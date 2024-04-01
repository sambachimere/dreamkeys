/**
 * Pandadoc Service
 * https://developers.pandadoc.com/docs/create-and-send-documents-using-nodejs
 * https://developers.pandadoc.com/docs/embedded-signing
 */
"use server";

export type Recipient = {
  email: string; //
  first_name: string;
  last_name: string;
  role: string;
};

export type Token = {
  name: string; //
  value: string;
};

const API_KEY = process.env.PANDADOC_API_KEY;
const PANDADOC_BASE_URI = "https://api.pandadoc.com/public/v1";
const AUTHORIZATION_HEADER = {
  Authorization: `API-Key ${API_KEY}`,
};

const DOCUMENT_EXPIRATION_TIME = 60 * 60; // 60s * 60 = 1 minute

export async function listTemplates({ tag }: { tag?: string[] }) {
  try {
    console.log("[PANDADOC SERVICE] listTemplates() start", AUTHORIZATION_HEADER, { tag });

    const result = await fetch(`${PANDADOC_BASE_URI}/templates`, {
      method: "GET",
      headers: {
        accept: "application/json",
        ...AUTHORIZATION_HEADER,
      },
    }).then((res) => res.json());

    console.log("[PANDADOC SERVICE] listTemplates() result", result);

    return result;
  } catch (error) {
    console.error("[PANDADOC SERVICE] listTemplates() ERROR : ", error);
    throw error;
  }
}

/**
 * 1. Create a document from a template or a PDF: POST https://api.pandadoc.com/public/v1/documents.
 * Fetch document_id from the response.
 */

export type CreateDocumentFromTemplateResult = {
  id: string;
  status: string;
  name: string;
  date_created: string;
  date_modified: string;
  expiration_date: string;
  uuid: string;
  links: {
    rel: string;
    href: string;
    type: string;
  }[];
  info_message: string;
};
export async function createDocumentFromTemplate({
  documentName,
  templateId,
  recipients,
  folderId,
  tokens,
  metadata,
  tags,
}: {
  documentName: string;
  templateId: string;
  recipients: Recipient[];
  folderId?: string;
  tokens?: Token[];
  metadata?: { [key: string]: string };
  tags?: string[];
}) {
  try {
    console.log("[PANDADOC SERVICE] createDocumentFromTemplate() start");

    const data = {
      // name: "[TEST][PANDADOC SERVICE] createDocumentFromTemplate()",
      name: documentName,
      template_uuid: templateId,
      folder_uuid: folderId,
      recipients: recipients,
      tokens: tokens,
      metadata: metadata,
      tags: ["created_via_api", ...(tags || [])],
    };

    const result: CreateDocumentFromTemplateResult = await fetch(`${PANDADOC_BASE_URI}/documents`, {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        ...AUTHORIZATION_HEADER,
      },
      body: JSON.stringify(data),
    }).then((res) => res.json());

    console.log("[PANDADOC SERVICE] createDocumentFromTemplate() result", result);

    return result;
  } catch (error) {
    console.error("[PANDADOC SERVICE] createDocumentFromTemplate() ERROR : ", error);
    throw error;
  }
}

/**
 * 2. Since the Create Document endpoint is asynchronous, make sure that your document is ready for embedding.
 * For this, use document_id to call Document Status until the document status is document.draft:
 * GET https://api.pandadoc.com/public/v1/documents/{document_id}.
 */

export type GetDocumentStatusResult = {
  id: string;
  name: string;
  status: string;
  date_created: string;
  date_modified: string;
  date_completed: string;
  expiration_date: string;
  version: string;
  uuid: string;
};
export async function getDocumentStatus({ documentId }: { documentId: string }) {
  try {
    console.log("[PANDADOC SERVICE] getDocumentStatus() start", { documentId });

    const result: GetDocumentStatusResult = await fetch(`${PANDADOC_BASE_URI}/documents/${documentId}`, {
      method: "GET",
      headers: {
        accept: "application/json",
        ...AUTHORIZATION_HEADER,
      },
    }).then((res) => res.json());

    console.log("[PANDADOC SERVICE] getDocumentStatus() result", result);

    return result;
  } catch (error) {
    console.error("[PANDADOC SERVICE] getDocumentStatus() ERROR : ", error);
    throw error;
  }
}

/**
 * 3. Send your document: POST https://api.pandadoc.com/public/v1/documents/{document_id}/send.
 * Use the silent: true parameter so that you don't send any emails to recepients.
 */
export type SendDocumentResult = {
  id: string;
  name: string;
  status: string;
  date_created: string;
  date_modified: string;
  expiration_date: string;
  version: string;
  uuid: string;
  recipients: {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    recipient_type: string;
    signing_order: string;
    shared_link: string;
  }[];
};
export async function sendDocument({
  documentId, //
  subject,
  message,
  silent = false,
}: {
  documentId: string;
  subject?: string;
  message?: string;
  silent?: boolean;
}) {
  try {
    console.log("[PANDADOC SERVICE] sendDocument() start", { documentId });

    const data = {
      subject: subject || "Mail subject",
      message: message || "Mail message",
      silent: silent,
      // forwarding_settings: { forwarding_allowed: true, forwarding_with_reassigning_allowed: true },
      // selected_approvers: { steps: { group: { type: "selectable", assignees: { is_selected: true } } } },
    };

    const result: SendDocumentResult = await fetch(`${PANDADOC_BASE_URI}/documents/${documentId}/send`, {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        ...AUTHORIZATION_HEADER,
      },
      body: JSON.stringify(data),
    }).then((res) => res.json());

    console.log("[PANDADOC SERVICE] sendDocument() result", result);

    return result;
  } catch (error) {
    console.error("[PANDADOC SERVICE] sendDocument() ERROR : ", error);
    throw error;
  }
}

/**
 * 4. Create a document link: POST https://api.pandadoc.com/public/v1/documents/{document_id}/session.
 * Use the id from the response to create a session.
 */
export type CreateDocumentSessionResult = {
  id: string;
  expires_at: string;
};
export async function createDocumentSession({
  documentId, //
  recipientEmail,
}: {
  documentId: string;
  recipientEmail: string;
}) {
  try {
    console.log("[PANDADOC SERVICE] createDocumentSession() start", { documentId });

    const data = {
      lifetime: DOCUMENT_EXPIRATION_TIME, // 1 hour
      recipient: recipientEmail,
    };

    const result: CreateDocumentSessionResult = await fetch(`${PANDADOC_BASE_URI}/documents/${documentId}/session`, {
      method: "POST",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
        ...AUTHORIZATION_HEADER,
      },
      body: JSON.stringify(data),
    }).then((res) => res.json());

    console.log("[PANDADOC SERVICE] createDocumentSession() result", result);

    return result;
  } catch (error) {
    console.error("[PANDADOC SERVICE] createDocumentSession() ERROR : ", error);
    throw error;
  }
}

/**
 * Download document
 * https://api.pandadoc.com/public/v1/documents/{id}/download
 */
export async function downloadDocument({ documentId }: { documentId: string }) {
  try {
    console.log("[PANDADOC SERVICE] downloadDocument() start", { documentId });

    const result = await fetch(`${PANDADOC_BASE_URI}/documents/${documentId}/download`, {
      method: "GET",
      headers: {
        accept: "application/json",
        ...AUTHORIZATION_HEADER,
      },
    });

    const blob = await result.blob();
    const buffer = await blob.arrayBuffer();
    const base64 = Buffer.from(buffer).toString("base64");

    console.log("[PANDADOC SERVICE] downloadDocument() ok");

    return base64;
  } catch (error) {
    console.error("[PANDADOC SERVICE] downloadDocument() ERROR : ", error);
    throw error;
  }
}

/**
 * Get document details
 * https://api.pandadoc.com/public/v1/documents/{id}/details
 */
export async function getDocumentDetails({ documentId }: { documentId: string }) {
  try {
    console.log("[PANDADOC SERVICE] getDocumentDetails() start");

    const result = await fetch(`${PANDADOC_BASE_URI}/documents/${documentId}/details`, {
      method: "GET",
      headers: {
        accept: "application/json",
        ...AUTHORIZATION_HEADER,
      },
    }).then((res) => res.json());

    console.log("[PANDADOC SERVICE] getDocumentDetails() result", result);

    return result as {
      [key: string]: any;
      recipients: {
        [key: string]: any;
        has_completed: boolean;
      }[];
    };
  } catch (error) {
    console.error("[PANDADOC SERVICE] getDocumentDetails() ERROR : ", error);
    throw error;
  }
}
