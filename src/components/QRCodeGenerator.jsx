import React, { useEffect, useRef, useState } from 'react';
import QRCodeStyling from 'qr-code-styling';
import { Download, Upload, Image as ImageIcon } from 'lucide-react';

const qrCode = new QRCodeStyling({
    width: 400,
    height: 400,
    type: 'svg',
    data: 'https://example.com',
    image: '',
    dotsOptions: {
        color: '#0f172a',
        type: 'rounded'
    },
    backgroundOptions: {
        color: '#ffffff',
    },
    imageOptions: {
        crossOrigin: 'anonymous',
        margin: 10
    }
});

const QRCodeGenerator = () => {
    const [content, setContent] = useState('https://example.com');
    const [logo, setLogo] = useState(null);
    const [fileError, setFileError] = useState('');
    const qrRef = useRef(null);

    useEffect(() => {
        if (qrRef.current) {
            qrRef.current.innerHTML = '';
            qrCode.append(qrRef.current);
        }
    }, []);

    useEffect(() => {
        qrCode.update({
            data: content,
            image: logo
        });
    }, [content, logo]);

    const handleContentChange = (e) => {
        setContent(e.target.value);
    };

    const handleLogoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 2 * 1024 * 1024) { // 2MB limit
                setFileError('File size too large (max 2MB)');
                return;
            }
            setFileError('');
            const reader = new FileReader();
            reader.onload = () => {
                setLogo(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleDownload = (ext) => {
        qrCode.download({
            extension: ext
        });
    };



    return (
        <div className="qr-container">
            {/* Controls Panel */}
            <div className="controls-panel">
                {/* Content Input */}



                {/* Content Input */}
                {/* Content Input */}
                <div className="input-group">
                    <label className="input-label">
                        Content
                    </label>
                    <textarea
                        value={content}
                        onChange={handleContentChange}
                        className="text-area"
                        placeholder="Enter URL or text..."
                    />
                </div>

                {/* Logo Upload */}
                <div className="input-group">
                    <label className="input-label">
                        Add Logo (Optional)
                    </label>
                    <div className="relative">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleLogoUpload}
                            className="hidden-input"
                            id="logo-upload"
                        />
                        <label
                            htmlFor="logo-upload"
                            className="upload-label"
                        >
                            <Upload className="icon-sm" />
                            {logo ? 'Change Logo' : 'Upload Image'}
                        </label>
                        {logo && (
                            <button
                                onClick={() => setLogo(null)}
                                className="remove-btn"
                            >
                                Remove
                            </button>
                        )}
                    </div>
                    {fileError && <p className="error-msg">{fileError}</p>}
                </div>

                <div className="tip-box">
                    <p className="tip-text">
                        <ImageIcon className="icon-sm" />
                        Pro Tip: Use a square image with a transparent background for best results.
                    </p>
                </div>
            </div>

            {/* Preview Panel */}
            <div className="preview-panel">
                <div className="qr-canvas" ref={qrRef}></div>

                <div className="download-group">
                    <button
                        onClick={() => handleDownload('png')}
                        className="download-btn btn-primary"
                    >
                        <Download className="icon-sm" /> PNG
                    </button>
                    <button
                        onClick={() => handleDownload('svg')}
                        className="download-btn btn-secondary"
                    >
                        <Download className="icon-sm" /> SVG
                    </button>
                </div>
                <button
                    onClick={() => handleDownload('jpeg')}
                    className="download-btn btn-secondary btn-full"
                >
                    <Download className="icon-sm" /> JPEG
                </button>
            </div>
        </div>
    );
};

export default QRCodeGenerator;
