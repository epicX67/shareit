import "./App.css"
import { useState, useEffect } from "react";
import { Button } from '@heroui/react';
import { TextArea } from '@heroui/react';
import { decrypt, encrypt } from './crypt/utils';
import { Input } from '@heroui/react';
import { QrCode, Key, HouseFill } from "@gravity-ui/icons";
import { Hero } from "./components/Hero"
import ThemeToggle from "./components/ThemToggle";
import { EncryptedResult } from "./components/EncryptedResult";
import { DecryptedResult } from "./components/DecryptedResult";

function App() {
  const [message, setMessage] = useState("");
  const [password, setPassword] = useState("");
  const [encrypted, setEncrypted] = useState("");
  const [decryptMode, setDecryptMode] = useState(false);
  const [inputPassword, setInputPassword] = useState("");
  const [decryptedText, setDecryptedText] = useState("");
  const [isResultModalOpen, setIsResultModalOpen] = useState(false);
  const [isDecryptResultModalOpen, setIsDecryptResultModalOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const data = params.get("data");

    if (data) {
      setDecryptMode(true);
      setEncrypted(data);
    }
  }, []);

  const handleEncrypt = async () => {
    if (!message || !password) return;

    const result = await encrypt(message, password);
    setEncrypted(result);
    setIsResultModalOpen(true)
  };

  const handleDecrypt = async () => {
    try {
      const result = await decrypt(encrypted, inputPassword);
      setDecryptedText(result);
      setIsDecryptResultModalOpen(true)
    } catch (e) {
      alert("Wrong password or corrupted data");
      setIsDecryptResultModalOpen(false)
    }
  };

  const goto = (val) => {
        const url = val.match(/^https?:\/\//i) ? val : `http://${val}`;
        const link = document.createElement("a")
        link.setAttribute("href", url)
        link.click()
    }

  const baseUrl = window.location.origin + window.location.pathname;
  const qrValue = `${baseUrl}?data=${encodeURIComponent(encrypted)}`;

  return (
    <div className="main">
      <ThemeToggle />

      {!decryptMode && (
        <>
          <Hero />
          <TextArea
            placeholder="Enter message or URL"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={4}
            cols={40}
          > </TextArea>
          <Input type="password" aria-label="Name" className="w-64" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <Button onClick={handleEncrypt}>
            <QrCode />
            Generate QR
          </Button>

          <EncryptedResult isopen={isResultModalOpen} close={() => setIsResultModalOpen(!isResultModalOpen)} value={qrValue} />
        </>
      )}

      {decryptMode && (
        <>
          <Button onClick={() => goto(baseUrl)} className="home_button" variant="tertiary">
            <HouseFill />
            Home
          </Button>
          <Input type="password" aria-label="Password" className="w-64" placeholder="Enter Password to Unlock" value={inputPassword} onChange={(e) => setInputPassword(e.target.value)} />
          <Button onClick={handleDecrypt}>
            <Key />
            Decrypt
          </Button>
          

          {decryptedText && (
            <DecryptedResult isopen={isDecryptResultModalOpen} close={() => setIsDecryptResultModalOpen(!isDecryptResultModalOpen)} value={decryptedText} />
          )}
        </>
      )}
    </div>
  );
}

export default App;