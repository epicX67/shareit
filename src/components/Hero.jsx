import {QrCode} from "@gravity-ui/icons";
import {Card, Link} from "@heroui/react";

export function Hero() {
  return (
    <Card className="w-[400px]" style={{"alignItems": "center"}}>
        <div style={{"display": "flex", "gap": "1rem"}}>
            <QrCode aria-label="QR icon" className="text-primary size-6" role="img" />
            <Card.Title>Share It</Card.Title>
        </div>
      <Card.Header>
        <Card.Description>
          Generate an encrypted QR code to securely share data across any platform.
        </Card.Description>
      </Card.Header>
      <Card.Footer>
        <Link
          aria-label="Go my portfolio (opens in new tab)"
          href="https://epicX67.github.io"
          rel="noopener noreferrer"
          target="_blank"
        >
          Know More about me
          <Link.Icon aria-hidden="true" />
        </Link>
      </Card.Footer>
    </Card>
  );
}
