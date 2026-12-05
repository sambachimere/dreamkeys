import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase/admin";

const FILENAME_TITLES: Record<string, string> = {
  "cni-recto.pdf": "Piece d'identite - Recto",
  "cni-verso.pdf": "Piece d'identite - Verso",
  "rib-proprietaire.pdf": "Releve d'Identite Bancaire (RIB)",
  "titre-propriete.pdf": "Titre de propriete",
  "attestation-pno.pdf": "Attestation d'assurance proprietaire non occupant (PNO)",
  "releve-charges.pdf": "Dernier releve de charges de copropriete",
  "dpe-officiel.pdf": "Diagnostic de Performance Energetique (DPE)",
  "erp.pdf": "Etat des Risques et Pollutions (ERP)",
  "attestation-boutin.pdf": "Attestation de surface habitable (Loi Boutin)",
  "taxe-fonciere.pdf": "Avis de taxe fonciere",
  "mandat-gestion.pdf": "Mandat de gestion locative DreamKeys",
  "bail-location.pdf": "Contrat de bail d'habitation",
};

function asciiSafe(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .trim();
}

/**
 * Generates a valid, self-contained single-page PDF 1.4 document with zero external dependencies.
 */
function buildSamplePdf({
  docTitle,
  fileName,
  propertyAddress,
  propertyRef,
}: {
  docTitle: string;
  fileName: string;
  propertyAddress: string;
  propertyRef: string;
}): Buffer {
  const safeTitle = asciiSafe(docTitle);
  const safeFile = asciiSafe(fileName);
  const safeAddress = asciiSafe(propertyAddress);
  const safeRef = asciiSafe(propertyRef);
  const today = new Date().toLocaleDateString("fr-FR");

  const lines = [
    "BT",
    "/F2 11 Tf",
    "0.98 0.03 0.32 rg",
    "56 760 Td",
    "(DREAMKEYS - GESTION LOCATIVE) Tj",
    "/F2 20 Tf",
    "0.09 0.18 0.27 rg",
    "0 -34 Td",
    `(${safeTitle}) Tj`,
    "/F1 11 Tf",
    "0.35 0.40 0.48 rg",
    "0 -26 Td",
    `(Logement : ${safeAddress}) Tj`,
    "0 -18 Td",
    `(Reference dossier : ${safeRef}  |  Fichier : ${safeFile}) Tj`,
    "0 -18 Td",
    `(Date d'edition : ${asciiSafe(today)}) Tj`,
    "ET",
    "0.86 0.88 0.91 RG 1 w 56 660 m 539 660 l S",
    "BT",
    "/F2 12 Tf",
    "0.09 0.18 0.27 rg",
    "56 630 Td",
    "(Attestation de piece justificative numerisee) Tj",
    "/F1 11 Tf",
    "0.22 0.27 0.35 rg",
    "0 -24 Td",
    "(Ce document PDF est genere automatiquement pour l'environnement de demonstration) Tj",
    "0 -18 Td",
    "(DreamKeys afin de permettre l'apercu et le telechargement des justificatifs) Tj",
    "0 -18 Td",
    "(associes au bien sans erreur de stockage.) Tj",
    "0 -32 Td",
    "(En production, la piece officielle deposee par le proprietaire ou le gestionnaire) Tj",
    "0 -18 Td",
    "(est servie directement depuis le coffre-fort numerique chiffre Supabase Storage.) Tj",
    "ET",
    "0.95 0.96 0.97 rg 56 440 483 76 re f",
    "0.86 0.88 0.91 RG 1 w 56 440 483 76 re S",
    "BT",
    "/F2 10 Tf",
    "0.09 0.18 0.27 rg",
    "72 492 Td",
    "(DreamKeys SAS - Agence immobiliere digitale agreee) Tj",
    "/F1 10 Tf",
    "0.35 0.40 0.48 rg",
    "0 -18 Td",
    "(Carte professionnelle CPI delivree par la CCI Paris Ile-de-France) Tj",
    "0 -16 Td",
    "(Garantie financiere Galian - https://dreamkeys.iteru.agency) Tj",
    "ET",
  ];

  const streamContent = lines.join("\n") + "\n";

  const objects: string[] = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n",
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    "5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n",
    `6 0 obj\n<< /Length ${Buffer.byteLength(streamContent, "utf8")} >>\nstream\n${streamContent}endstream\nendobj\n`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];
  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }

  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

  return Buffer.from(pdf, "utf8");
}

function getContentType(filePath: string): string {
  const lower = filePath.toLowerCase();
  if (lower.endsWith(".pdf")) return "application/pdf";
  if (lower.endsWith(".png")) return "image/png";
  if (lower.endsWith(".webp")) return "image/webp";
  if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
  return "application/octet-stream";
}

export async function GET(
  _request: Request,
  { params }: { params: { path: string[] } },
) {
  const segments = (params.path || []).filter((s) => s && s !== "." && s !== "..");
  if (segments.length === 0) {
    return NextResponse.json({ error: "Document manquant" }, { status: 400 });
  }

  const storagePath = segments.join("/");
  const fileName = segments[segments.length - 1];

  // 1. Try real file from Supabase Storage first
  try {
    const { data, error } = await supabaseAdmin.storage
      .from("property-documents")
      .download(storagePath);

    if (!error && data) {
      const arrayBuffer = await data.arrayBuffer();
      return new NextResponse(Buffer.from(arrayBuffer), {
        status: 200,
        headers: {
          "Content-Type": data.type || getContentType(storagePath),
          "Content-Disposition": `inline; filename="${fileName.replace(/"/g, "")}"`,
          "Cache-Control": "private, max-age=300",
        },
      });
    }
  } catch {
    // Fall through to generated sample PDF for demo paths
  }

  // 2. Fallback: generate a clean valid French PDF for demo document paths
  const maybePropertyId = Number(segments[0]);
  let propertyAddress = "Logement gere par DreamKeys";
  let propertyRef = Number.isFinite(maybePropertyId) && maybePropertyId > 0 ? `DK-${1000 + maybePropertyId}` : "DK-DEMO";

  if (Number.isFinite(maybePropertyId) && maybePropertyId > 0) {
    try {
      const { data: property } = await supabaseAdmin
        .from("properties")
        .select("address, webpage_title")
        .eq("property_id", maybePropertyId)
        .maybeSingle();

      if (property?.address) {
        propertyAddress = property.address;
      }
    } catch {
      // keep default address
    }
  }

  const lowerFile = fileName.toLowerCase();
  const docTitle =
    FILENAME_TITLES[lowerFile] ||
    (lowerFile.startsWith("devis-")
      ? "Devis d'intervention artisan"
      : lowerFile.startsWith("facture-")
        ? "Facture d'intervention artisan"
        : fileName
            .replace(/\.[^.]+$/, "")
            .replace(/[-_]+/g, " ")
            .replace(/^\w/, (c) => c.toUpperCase()));

  const pdfBuffer = buildSamplePdf({
    docTitle,
    fileName,
    propertyAddress,
    propertyRef,
  });

  return new NextResponse(pdfBuffer, {
    status: 200,
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="${fileName.replace(/"/g, "")}"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
