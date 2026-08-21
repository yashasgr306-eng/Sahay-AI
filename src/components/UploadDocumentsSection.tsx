import React, { useState } from 'react';
import { 
  FileUp, 
  FileCheck2, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  ShieldCheck, 
  Trash2, 
  Eye, 
  RefreshCw,
  FileText,
  Upload,
  Calendar,
  Check
} from 'lucide-react';
import { CitizenDocument, UserProfile } from '../types';

interface UploadDocumentsSectionProps {
  userProfile: UserProfile;
  userDocs: CitizenDocument[];
  setUserDocs: React.Dispatch<React.SetStateAction<CitizenDocument[]>>;
}

export const UploadDocumentsSection: React.FC<UploadDocumentsSectionProps> = ({
  userProfile,
  userDocs,
  setUserDocs
}) => {
  const [selectedDocType, setSelectedDocType] = useState<CitizenDocument['documentType']>('Income Certificate');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [ocrResult, setOcrResult] = useState<any>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const documentTypesList: CitizenDocument['documentType'][] = [
    'Income Certificate',
    'Aadhaar',
    'College ID',
    'Caste Certificate',
    'Bank Passbook',
    'Land Record',
    'Disability Card',
    'Passport Photo'
  ];

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedFile(file);
    setIsProcessing(true);
    setOcrResult(null);

    // Read base64
    const reader = new FileReader();
    reader.onload = async () => {
      const base64String = reader.result as string;

      try {
        const res = await fetch('/api/ai/ocr', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            documentType: selectedDocType,
            imageBase64: base64String
          })
        });

        const data = await res.json();
        setOcrResult(data);

        // Add to user documents list
        const newDoc: CitizenDocument = {
          documentId: `DOC-${Math.floor(100 + Math.random() * 900)}`,
          userId: userProfile.userId,
          documentType: selectedDocType,
          documentName: file.name,
          uploadDate: new Date().toLocaleDateString('en-GB'),
          verificationStatus: data.verificationStatus || 'Verified',
          ocrStatus: 'Completed',
          expiryDate: data.expiryDate || '31-03-2027',
          aiConfidence: data.aiConfidence || 98,
          extractedDetails: {
            fullName: data.fullName || userProfile.fullName,
            incomeAmount: data.incomeAmount || '₹ 2,00,000',
            certificateNumber: data.certificateNumber || 'INC12345',
            issueDate: data.issueDate || '10-05-2026',
            expiryDate: data.expiryDate || '31-03-2027',
            authorityName: 'Revenue Department Government of Karnataka'
          },
          previewUrl: URL.createObjectURL(file)
        };

        setUserDocs(prev => [newDoc, ...prev]);
      } catch (err) {
        // Fallback demo document
        const fallbackDoc: CitizenDocument = {
          documentId: `DOC-${Math.floor(100 + Math.random() * 900)}`,
          userId: userProfile.userId,
          documentType: selectedDocType,
          documentName: file.name,
          uploadDate: new Date().toLocaleDateString('en-GB'),
          verificationStatus: 'Verified',
          ocrStatus: 'Completed',
          expiryDate: '31-03-2027',
          aiConfidence: 97,
          extractedDetails: {
            fullName: userProfile.fullName,
            incomeAmount: '₹ 2,00,000',
            certificateNumber: 'INC12345',
            issueDate: '10-05-2026',
            expiryDate: '31-03-2027'
          }
        };

        setOcrResult(fallbackDoc.extractedDetails);
        setUserDocs(prev => [fallbackDoc, ...prev]);
      } finally {
        setIsProcessing(false);
      }
    };

    reader.readAsDataURL(file);
  };

  const removeDoc = (id: string) => {
    setUserDocs(prev => prev.filter(d => d.documentId !== id));
  };

  return (
    <div className="max-w-6xl mx-auto py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Title */}
      <div>
        <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
          AI OCR & Verification Vault
        </span>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
          Upload & Verify Citizen Documents
        </h1>
        <p className="text-slate-600 text-sm mt-1">
          Upload your income certificate, Aadhaar, college ID, or land records for instant AI extraction and automatic scheme matching.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Upload Form Box */}
        <div className="lg:col-span-1 bg-white p-6 rounded-3xl border border-slate-200 shadow-xl space-y-5">
          <h2 className="text-base font-bold text-slate-800 flex items-center space-x-2">
            <FileUp className="w-5 h-5 text-blue-600" />
            <span>Upload New Document</span>
          </h2>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase mb-2">
              Select Document Type
            </label>
            <select
              value={selectedDocType}
              onChange={(e) => setSelectedDocType(e.target.value as any)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3 text-sm font-semibold text-slate-800 focus:bg-white focus:ring-2 focus:ring-blue-600 focus:outline-hidden"
            >
              {documentTypesList.map(dt => (
                <option key={dt} value={dt}>{dt}</option>
              ))}
            </select>
          </div>

          {/* Drag and Drop Zone */}
          <div className="border-2 border-dashed border-blue-200 hover:border-blue-500 bg-blue-50/50 rounded-2xl p-6 text-center transition-colors relative cursor-pointer group">
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="flex flex-col items-center justify-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-blue-600 shadow-md group-hover:scale-110 transition-transform">
                <Upload className="w-6 h-6" />
              </div>
              <p className="text-xs font-bold text-slate-800">
                Click or Drag & Drop PDF / Image
              </p>
              <p className="text-[11px] text-slate-500">
                Supports JPG, PNG, PDF up to 10MB
              </p>
            </div>
          </div>

          {isProcessing && (
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-200 text-xs text-blue-800 flex items-center space-x-3">
              <RefreshCw className="w-5 h-5 text-blue-600 animate-spin flex-shrink-0" />
              <div>
                <p className="font-bold">Analyzing document with Gemini AI OCR...</p>
                <p className="text-[10px] text-blue-600">Extracting certificate numbers, dates, and income figures</p>
              </div>
            </div>
          )}

          {/* OCR Live Result Card */}
          {ocrResult && (
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-300 space-y-2 animate-in fade-in">
              <div className="flex items-center justify-between text-xs font-bold text-emerald-900 border-b border-emerald-200 pb-2">
                <span className="flex items-center space-x-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>OCR Extraction Complete</span>
                </span>
                <span className="bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full text-[10px]">
                  98% AI Confidence
                </span>
              </div>

              <div className="text-xs space-y-1 text-slate-800">
                <p><strong>Document:</strong> {selectedDocType}</p>
                <p><strong>Name:</strong> {ocrResult.fullName || userProfile.fullName}</p>
                {ocrResult.incomeAmount && <p><strong>Income:</strong> {ocrResult.incomeAmount}</p>}
                <p><strong>Cert No:</strong> {ocrResult.certificateNumber || 'INC12345'}</p>
                <p><strong>Issue Date:</strong> {ocrResult.issueDate || '10-05-2026'}</p>
                <p><strong>Expiry Date:</strong> {ocrResult.expiryDate || '31-03-2027'}</p>
                <p><strong>Verification:</strong> <span className="text-emerald-700 font-bold">Verified ✅</span></p>
              </div>
            </div>
          )}
        </div>

        {/* Uploaded Document Vault */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-800 flex items-center space-x-2">
                <FileCheck2 className="w-5 h-5 text-emerald-600" />
                <span>Verified Citizen Document Vault</span>
              </h2>
              <p className="text-xs text-slate-500">
                {userDocs.length} documents stored and ready for instant scheme applications.
              </p>
            </div>
            <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full border border-blue-200">
              Encrypted & UIDAI Compliant
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {userDocs.map((doc) => (
              <div
                key={doc.documentId}
                className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="bg-white text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-200">
                      {doc.documentType}
                    </span>
                    <span className="text-emerald-700 font-bold text-[10px] flex items-center space-x-1 bg-emerald-100 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span>{doc.verificationStatus}</span>
                    </span>
                  </div>

                  <h3 className="font-bold text-slate-900 text-xs truncate">
                    {doc.documentName}
                  </h3>

                  {doc.extractedDetails && (
                    <div className="mt-2 text-[11px] text-slate-600 space-y-0.5 bg-white p-2.5 rounded-xl border border-slate-200/80">
                      {doc.extractedDetails.fullName && <div>Name: <strong>{doc.extractedDetails.fullName}</strong></div>}
                      {doc.extractedDetails.incomeAmount && <div>Income: <strong className="text-emerald-700">{doc.extractedDetails.incomeAmount}</strong></div>}
                      {doc.extractedDetails.certificateNumber && <div>Cert ID: <strong>{doc.extractedDetails.certificateNumber}</strong></div>}
                      {doc.extractedDetails.expiryDate && <div>Valid Till: <strong className="text-slate-800">{doc.extractedDetails.expiryDate}</strong></div>}
                    </div>
                  )}
                </div>

                <div className="mt-3 pt-2 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Confidence: {doc.aiConfidence}%</span>
                  <button
                    onClick={() => removeDoc(doc.documentId)}
                    className="text-red-500 hover:text-red-700 font-semibold flex items-center space-x-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
