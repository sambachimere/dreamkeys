export async function GET(request: Request) {
  return new Response("Hello, Next.js!", {
    status: 200,
  });
}

// import * as DropboxSign from "@dropbox/sign";

// import fs from "fs";

// export async function POST(request: Request) {
//   const res = await request.json();
// const signatureRequestApi = new DropboxSign.SignatureRequestApi();

// Configure HTTP basic authorization: api_key
// signatureRequestApi.username = "739f80cfafb0b0131b379fab80bbcbe765b4d382d41c056e459906cfad14fbce";

// or, configure Bearer (JWT) authorization: oauth2
// signatureRequestApi.accessToken = "YOUR_ACCESS_TOKEN";

// const signer1: DropboxSign.SubSignatureRequestSigner = {
//   emailAddress: "jack@example.com",
//   name: "Jack",
//   order: 0,
// };

// const signer2: DropboxSign.SubSignatureRequestSigner = {
//   emailAddress: "jill@example.com",
//   name: "Jill",
//   order: 1,
// };

// const signingOptions: DropboxSign.SubSigningOptions = {
//   draw: true,
//   type: true,
//   upload: true,
//   phone: true,
//   defaultType: DropboxSign.SubSigningOptions.DefaultTypeEnum.Draw,
// };

// const data: DropboxSign.SignatureRequestCreateEmbeddedRequest = {
//   clientId: "ec64a202072370a737edf4a0eb7f4437",
//   title: "NDA with Acme Co.",
//   subject: "The NDA we talked about",
//   message: "Please sign this NDA and then we can discuss more. Let me know if you have any questions.",
//   signers: [signer1, signer2],
//   ccEmailAddresses: ["lawyer1@dropboxsign.com", "lawyer2@dropboxsign.com"],
//   files: [fs.createReadStream("example_signature_request.pdf")],
//   signingOptions,
//   testMode: true,
// };

// const result = signatureRequestApi.signatureRequestCreateEmbedded(data);
// result
//   .then((response) => {
//     console.log(response.body);
//   })
//   .catch((error) => {
//     console.log("Exception when calling Dropbox Sign API:");
//     console.log(error.body);
//   });
// return result;

//   return new Response("Hello, Next.js!", {
//     status: 200,
//   });
// }
