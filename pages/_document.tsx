import Document, {
  DocumentContext,
  Head,
  Html,
  Main,
  NextScript,
} from 'next/document';
import * as React from 'react';
import { ServerStyleSheet } from 'styled-components';

export default class MyDocument extends Document {
  static async getInitialProps(ctx: DocumentContext) {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) =>
            sheet.collectStyles(<App {...props} />),
        });

      const initialProps = await Document.getInitialProps(ctx);
      return {
        ...initialProps,
        styles: (
          <>
            {initialProps.styles}
            {sheet.getStyleElement()}
          </>
        ),
      };
    } finally {
      sheet.seal();
    }
  }

  render(): JSX.Element {
    return (
      <Html>
        <Head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" />
          <link
            href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;700;900&display=swap"
            rel="stylesheet"
          />

          <link rel="icon" href="/logo.png" />
          <link rel="apple-touch-icon" href="/logo.png" />

          <meta property="og:title" content="Pranesh | Resume" />
          <meta name="author" content="Pranesh" />
          <meta property="og:locale" content="en_US" />
          <meta
            name="description"
            content="Pranesh S, AI/ML Engineer building production LLM systems: agentic pipelines on MCP and AWS Bedrock AgentCore, RAG platforms and multi-agent workflows."
          />
          <meta property="keywords" content="Pranesh, Resume, Portfolio, Pranesh Resume, Pranesh Resume Website, Resume like website, Pranesh BIT, Pranesh AIML, Pranesh Developer, Resume Style Website, Pranesh Resume Style Website" />
          <meta property="og:type" content="website" />
          <meta
            property="og:description"
            content="Pranesh S, AI/ML Engineer building production LLM systems: agentic pipelines on MCP and AWS Bedrock AgentCore, RAG platforms and multi-agent workflows."
          />
          <meta name="google-site-verification" content="9c9WJrB6k1_0JHlUx3V8JNS7B5t4OGt8asr9IeJZhkM" />
          <link rel="canonical" href="https://praneshresume.vercel.app" />
          <meta property="og:url" content="https://praneshresume.vercel.app" />
          <meta property="og:site_name" content="Pranesh Resume" />
        </Head>

        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
