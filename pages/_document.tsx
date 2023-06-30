import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      {/* <Head /> */}
      <Head>
        <title>DreamKeys</title>
        <meta name="description" content="Site internet DreamKeys" />
        <link rel="icon" href="/favicon.png" />
      </Head>
      <body className="h-screen">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
