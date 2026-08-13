'use client';

import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Check, Share2, Download, MessageCircle, X, Sparkles } from 'lucide-react';

export default function ShareModal({ wishUrl, recipientName = 'Someone', isOpen, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const fullUrl = wishUrl.startsWith('http')
    ? wishUrl
    : `${typeof window !== 'undefined' ? window.location.origin : ''}${wishUrl}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const shareToWhatsApp = () => {
    const text = encodeURIComponent(
      `I made something special for you ${recipientName} ❤️\n\nOpen your surprise:\n${fullUrl}`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `A digital surprise for ${recipientName} ❤️`,
          text: `Open your personalized celebration surprise on WishMakerz!`,
          url: fullUrl
        });
      } catch (err) {
        console.log('Share error or cancelled:', err);
      }
    } else {
      copyToClipboard();
    }
  };

  const downloadQRCode = () => {
    const svgElement = document.getElementById('wish-qr-code');
    if (!svgElement) return;

    const svgData = new XMLSerializer().serializeToString(svgElement);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width + 40;
      canvas.height = img.height + 40;
      if (ctx) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 20, 20);
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = `${recipientName.toLowerCase()}-wish-qr.png`;
        downloadLink.href = pngFile;
        downloadLink.click();
      }
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="bg-slate-900 border border-slate-800 text-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative space-y-6">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-full bg-slate-800/60"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-400 mx-auto flex items-center justify-center shadow-lg shadow-rose-500/20">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-black tracking-tight">Your Wish Is Ready! 🎉</h3>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            Share this link or QR code with {recipientName} to deliver their digital surprise.
          </p>
        </div>

        {/* QR Code Container */}
        <div className="bg-white p-4 rounded-2xl w-fit mx-auto shadow-xl flex flex-col items-center">
          <QRCodeSVG
            id="wish-qr-code"
            value={fullUrl}
            size={160}
            bgColor="#ffffff"
            fgColor="#0f172a"
            level="H"
            includeMargin={true}
          />
        </div>

        {/* URL Display + Copy Button */}
        <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl p-1.5 pl-3">
          <input
            type="text"
            readOnly
            value={fullUrl}
            className="bg-transparent text-xs text-slate-300 w-full focus:outline-none truncate"
          />
          <button
            type="button"
            onClick={copyToClipboard}
            className="px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition-all shrink-0 flex items-center gap-1"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" /> Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copy
              </>
            )}
          </button>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={shareToWhatsApp}
            className="py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={downloadQRCode}
            className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            <span>Save QR Code</span>
          </button>
        </div>

        {typeof navigator !== 'undefined' && navigator.share && (
          <button
            type="button"
            onClick={handleNativeShare}
            className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-extrabold text-xs shadow-lg shadow-rose-500/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
          >
            <Share2 className="w-4 h-4" />
            <span>More Share Options</span>
          </button>
        )}
      </div>
    </div>
  );
}
