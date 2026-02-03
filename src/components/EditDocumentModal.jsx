import React from "react";

export default function EditDocumentModal({
  isOpen,
  document,
  onClose,
  onSave,
}) {
  if (!isOpen || !document) return null;

  const handleChange = (key, value) => {
    onSave({ ...document, [key]: value }, false);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-96 p-6">
        <h2 className="text-lg font-semibold mb-4">Edit Document</h2>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-sm text-gray-600 mb-1">
            Document Name
          </label>
          <input
            type="text"
            value={document.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
          />
        </div>

        {/* Status */}
        <div className="mb-6">
          <label className="block text-sm text-gray-600 mb-1">Status</label>
          <select
            value={document.status}
            onChange={(e) => handleChange("status", e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm"
          >
            <option value="needs_signing">Needs Signing</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm border rounded-md"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave(document, true)}
            className="px-4 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-500"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
