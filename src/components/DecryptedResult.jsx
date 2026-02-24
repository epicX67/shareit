import { Check, NodesRight, CopyPicture, Link,  Globe, ArrowUpRightFromSquare, Link as LinkIcon, SquareDashedText } from "@gravity-ui/icons";
import { Button, Modal, ButtonGroup } from "@heroui/react";
import { QRCodeCanvas } from "qrcode.react";
import { useState, useEffect, useRef } from "react";
import html2canvas from 'html2canvas';
import * as htmlToImage from "html-to-image";
import { Surface } from '@heroui/react';

export function DecryptedResult({ isopen, close, value }) {
    const divRef = useRef(null);
    const [isUrl, setIsUrl] = useState(false)

    useEffect(() => {
        try {
            new URL(value);
            setIsUrl(true)
        } catch {
            setIsUrl(false)
        }
    }, [value]);


    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(value);
            alert('Content copied to clipboard!');
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    }

    const goto = (val) => {
        const url = val.match(/^https?:\/\//i) ? val : `http://${val}`;
        const link = document.createElement("a")
        link.setAttribute("href", url)
        link.click()
    }

    return (
        <Modal isOpen={isopen}>
            <Modal.Backdrop>
                <Modal.Container>
                    <Modal.Dialog className="sm:max-w-[360px]">
                        <Modal.CloseTrigger onClick={() => close()} />
                        <Modal.Header>
                            <div style={{ "display": "flex", "gap": "1rem", "alignItems": "center", "marginBottom": "1rem", "justifyContent": "center", "paddingRight": "1rem", "marginTop": "1.5rem" }}>
                                <Modal.Icon className="bg-success">
                                    <Check className="size-5 text-default" />
                                </Modal.Icon>
                                <Modal.Heading>Successfully Decrypted</Modal.Heading>
                            </div>
                        </Modal.Header>
                        <Modal.Body style={{ "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                            {isUrl ? (
                                // <Link href={value}>
                                //     External link
                                //     <Link.Icon className="ml-1.5 size-3">
                                //         <ArrowUpRightFromSquare />
                                //     </Link.Icon>
                                // </Link>
                                <Button onClick={() => goto(value)}>
                                    <Globe />
                                    Go to the link
                                </Button>
                            ) : (
                                <Surface className="flex min-w-[300px] flex-col gap-3 rounded-3xl p-6" variant="secondary" >
                                    <h3 className="text-base font-semibold text-foreground">Decrypted Content</h3>
                                    <div style={{"maxHeight": "6rem", "overflow": "auto", "paddingRight": ".5rem"}}>
                                        <p className="text-sm text-muted" style={{"wordBreak": "break-all"}}>
                                        {value}
                                    </p>
                                    </div>
                                    
                                </Surface>
                            )}
                        </Modal.Body>
                        <Modal.Footer style={{ "display": "flex", "alignItems": "center", "justifyContent": "center", "marginTop": "2rem" }}>
                            <div className="flex flex-col gap-2">
                                <ButtonGroup variant="tertiary">
                                    {isUrl ? (
                                        <Button onClick={copyLink}>
                                            <Link />
                                            Copy Link
                                        </Button>
                                    ) : (
                                        <Button onClick={copyLink}>
                                            <SquareDashedText />
                                            Copy Text
                                        </Button>
                                    )}

                                </ButtonGroup>
                            </div>
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}