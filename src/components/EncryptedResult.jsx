import { Check, NodesRight, CopyPicture, Link } from "@gravity-ui/icons";
import { Button, Modal, ButtonGroup } from "@heroui/react";
import { QRCodeCanvas } from "qrcode.react";
import { useState, useEffect, useRef } from "react";
import html2canvas from 'html2canvas';
import * as htmlToImage from "html-to-image";

export function EncryptedResult({ isopen, close, value }) {
    const divRef = useRef(null);
    const [duringShare, setDuringShare] = useState(false)



    const copyDivAsImage = async () => {
        if (!divRef.current) return;

        setDuringShare(true)
        const canvas = await htmlToImage.toCanvas(divRef.current);
        setDuringShare(false)

        canvas.toBlob(async (blob) => {
            await navigator.clipboard.write([
                new ClipboardItem({
                    'image/png': blob,
                }),
            ])
        })

        alert('Image copied to clipboard!');
    };

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(value);
            alert('Url copied to clipboard!');
        } catch (err) {
            console.error("Failed to copy:", err);
        }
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
                                <Modal.Heading>Successfully Generated</Modal.Heading>
                            </div>
                        </Modal.Header>
                        <Modal.Body style={{ "display": "flex", "alignItems": "center", "justifyContent": "center" }}>
                            <QRCodeCanvas ref={divRef} value={value} size={200} />
                        </Modal.Body>
                        <Modal.Footer style={{ "display": "flex", "alignItems": "center", "justifyContent": "center", "marginTop": "2rem" }}>
                            {!duringShare ? (
                                <div className="flex flex-col gap-2">
                                    <ButtonGroup variant="tertiary">
                                        <Button onClick={copyLink}>
                                            <Link />
                                            Link
                                        </Button>
                                        <Button onClick={copyDivAsImage}>
                                            <CopyPicture />
                                            Copy Picture
                                        </Button>
                                        <Button>
                                            <NodesRight />
                                            Share
                                        </Button>
                                    </ButtonGroup>
                                </div>
                            ) : (
                                <></>
                            )}
                        </Modal.Footer>
                    </Modal.Dialog>
                </Modal.Container>
            </Modal.Backdrop>
        </Modal>
    );
}