'use client';

import { useState } from 'react';
import { MedicalRecord } from '@/types/medical';
import { Lock, Unlock, Eye, EyeOff, Calendar, Tag } from 'lucide-react';

interface MedicalRecordCardProps {
  record: MedicalRecord;
  onView: (record: MedicalRecord) => void;
  onShare: (record: MedicalRecord) => void;
  onEncrypt: (record: MedicalRecord) => void;
  onDecrypt: (record: MedicalRecord) => void;
}

export default function MedicalRecordCard({ 
  record, 
  onView, 
  onShare, 
  onEncrypt, 
  onDecrypt 
}: MedicalRecordCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const getTypeColor = (type: string) => {
    const colors = {
      lab_result: 'bg-blue-100 text-blue-800',
      prescription: 'bg-green-100 text-green-800',
      diagnosis: 'bg-red-100 text-red-800',
      imaging: 'bg-purple-100 text-purple-800',
      vital_signs: 'bg-yellow-100 text-yellow-800',
      notes: 'bg-gray-100 text-gray-800',
    };
    return colors[type as keyof typeof colors] || colors.notes;
  };

  const getAccessLevelColor = (level: string) => {
    const colors = {
      private: 'bg-red-100 text-red-800',
      shared: 'bg-green-100 text-green-800',
      emergency: 'bg-orange-100 text-orange-800',
    };
    return colors[level as keyof typeof colors] || colors.private;
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-1">{record.title}</h3>
            <p className="text-sm text-gray-600 mb-2">{record.description}</p>
            
            {/* Tags and metadata */}
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(record.type)}`}>
                {record.type.replace('_', ' ')}
              </span>
              <span className={`px-2 py-1 text-xs font-medium rounded-full ${getAccessLevelColor(record.accessLevel)}`}>
                {record.accessLevel}
              </span>
              {record.isEncrypted && (
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-indigo-100 text-indigo-800 flex items-center gap-1">
                  <Lock size={12} />
                  Encrypted
                </span>
              )}
            </div>

            {/* Tags */}
            {record.tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mb-2">
                {record.tags.map((tag, index) => (
                  <span key={index} className="inline-flex items-center gap-1 px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                    <Tag size={10} />
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Date and provider */}
            <div className="flex items-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <Calendar size={12} />
                {new Date(record.timestamp).toLocaleDateString()}
              </div>
              {record.providerName && (
                <span>Provider: {record.providerName}</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="p-4 bg-gray-50 flex items-center justify-between">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-1 px-3 py-2 text-sm text-blue-600 hover:text-blue-800"
        >
          {isExpanded ? <EyeOff size={14} /> : <Eye size={14} />}
          {isExpanded ? 'Hide Details' : 'View Details'}
        </button>

        <div className="flex items-center gap-2">
          {record.isEncrypted ? (
            <button
              onClick={() => onDecrypt(record)}
              className="flex items-center gap-1 px-3 py-2 text-sm bg-orange-100 text-orange-700 rounded hover:bg-orange-200"
            >
              <Unlock size={14} />
              Decrypt
            </button>
          ) : (
            <button
              onClick={() => onEncrypt(record)}
              className="flex items-center gap-1 px-3 py-2 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
            >
              <Lock size={14} />
              Encrypt
            </button>
          )}
          
          <button
            onClick={() => onShare(record)}
            className="px-3 py-2 text-sm bg-green-100 text-green-700 rounded hover:bg-green-200"
          >
            Share
          </button>
          
          <button
            onClick={() => onView(record)}
            className="px-3 py-2 text-sm bg-gray-100 text-gray-700 rounded hover:bg-gray-200"
          >
            Open
          </button>
        </div>
      </div>

      {/* Expanded details */}
      {isExpanded && (
        <div className="p-4 border-t border-gray-100 bg-gray-50">
          <h4 className="text-sm font-medium text-gray-900 mb-2">Record Details</h4>
          {record.isEncrypted ? (
            <div className="text-sm text-gray-600 italic">
              This record is encrypted. Decrypt to view contents.
            </div>
          ) : (
            <div className="space-y-2">
              {Object.entries(record.data).map(([key, value]) => (
                <div key={key} className="flex">
                  <span className="font-medium text-gray-700 min-w-0 w-1/3 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}:
                  </span>
                  <span className="text-gray-600 ml-2 flex-1">
                    {typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value)}
                  </span>
                </div>
              ))}
            </div>
          )}
          
          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="text-xs text-gray-500">
              Record Hash: <span className="font-mono">{record.hash}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
